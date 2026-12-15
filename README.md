# Playtest Lens and Last Seat

Two local-first AI product demos by Pooja Hegde. Run `python3 -m http.server 8000` from this directory and open [/playtest-lens/](http://localhost:8000/playtest-lens/) or [/last-seat/](http://localhost:8000/last-seat/). No accounts or keys required.

**Playtest Lens.** Watch an original 28-second staged game session, jump to four moments, compare each saved model finding with the caption and game events, and save your correction. Qwen read the events and captions. It did not watch the pixels. The second finding contradicts itself about confusion. Review that segment before accepting its interpretation. This single scripted test does not establish accuracy on real players.

**Last Seat.** Change fictional inventory and inspect the model's proposed tool call. Booking rules enforce availability, adjacency and the all-in price; only explicit confirmation creates a simulated reservation. In the recorded run Qwen chose Friday despite a fee raising its total to $130. Inspect the trace to see the validator offer Saturday for $118. Reservations last until the scenario changes or the page reloads.

## Reproduce the model and video artifacts

On Apple Silicon, install Python 3.12, then `pip install mlx-lm pillow imageio-ffmpeg`. Run `python scripts/render_clip.py` to render the original video, then run `python scripts/render_audio.py` on macOS to mix the Samantha narration, door sounds and switch chime into the MP4. Run `python scripts/run_model.py` for new local language-model inference; the first run downloads Qwen2.5-3B-Instruct 4-bit weights. Set `MODEL_PATH` to use an existing local snapshot. Scripts overwrite the bundled results. Model/library revisions may change observations and proposed actions.

The browser replays those saved inferences and executes the interactive review and simulated reservation workflows locally.
