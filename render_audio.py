"""Add locally synthesized player speech and game cues to the rendered MP4 (macOS)."""
import json
import subprocess
import tempfile
from pathlib import Path
import imageio_ffmpeg
import numpy as np

folder = Path(__file__).resolve().parents[1] / 'playtest-lens'
ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
rate = 44100
mix = np.zeros(28 * rate, dtype=np.float32)

def cue(start, frequency, duration, volume):
    t = np.arange(round(duration * rate)) / rate
    envelope = np.minimum(1, t / .012) * np.exp(-5 * t / duration)
    offset = round(start * rate)
    mix[offset:offset + len(t)] += volume * np.sin(2*np.pi*frequency*t) * envelope

with tempfile.TemporaryDirectory() as temp:
    tmp = Path(temp)
    for segment in json.loads((folder/'session.json').read_text()):
        voice = tmp/'voice.aiff'
        subprocess.run(['say','-v','Samantha','-r','168','-o',str(voice),segment['quote']],check=True)
        pcm = subprocess.check_output([ffmpeg,'-loglevel','error','-i',str(voice),'-f','f32le','-ac','1','-ar',str(rate),'-'])
        samples = np.frombuffer(pcm, '<f4')
        if samples.size == 0 or abs(samples).max() < .01:
            raise ValueError('Empty voice recording')
        offset = round((segment['start']+.25)*rate)
        mix[offset:offset+len(samples)] += .74*samples/abs(samples).max()
    for time in [4,10]:
        cue(time,185,.18,.20)
        cue(time+.19,132,.25,.18)
    for index,frequency in enumerate([440,554,659]):
        cue(19+index*.12,frequency,.32,.18)
    target=tmp/'voiced.mp4'
    subprocess.run([ffmpeg,'-loglevel','error','-i',str(folder/'session.mp4'),'-f','f32le','-ar',str(rate),'-ac','1','-i','-','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','96k','-movflags','+faststart',str(target)],input=mix.astype('<f4').tobytes(),check=True)
    (folder/'session.mp4').write_bytes(target.read_bytes())
