"""Generate reproducible offline inference records with MLX and local Qwen weights."""
import json, os, sys
from pathlib import Path
from mlx_lm import load, generate
from mlx_lm.sample_utils import make_sampler
root=Path(__file__).resolve().parents[1]
model,tokenizer=load(os.environ.get('MODEL_PATH','mlx-community/Qwen2.5-3B-Instruct-4bit'))

def infer(prompt):
    chat=tokenizer.apply_chat_template([{'role':'user','content':prompt}],tokenize=False,add_generation_prompt=True)
    return generate(model,tokenizer,prompt=chat,max_tokens=110,sampler=make_sampler(temp=0),verbose=False).strip()

session=json.loads((root/'playtest-lens/session.json').read_text())
for moment in session:
    prompt='You are reviewing a game playtest. Write one sentence explaining the strongest observation from this segment. Distinguish intentional exploration from confusion. Only use these supplied facts. Player caption: '+moment['quote']+' Game events: '+moment['events']
    moment['finding']=infer(prompt)
(root/'playtest-lens/findings.json').write_text(json.dumps(session,indent=2))
policies={'steady':'Friday A3/A4 adjacent $110 total; Saturday B1/B2 adjacent $118 total.',
'fee':'Friday A3/A4 adjacent $130 including fees; Saturday B1/B2 adjacent $118 total.',
'sold':'Friday A3 sold; Saturday B1/B2 adjacent $118 total.',
'split':'Friday A3/A7 apart $110 total; Saturday B1/B5 apart $118 total.'}
plans={}
for key,inventory in policies.items():
    prompt = """Select the cheapest available adjacent pair whose total is strictly below $120.
Return the name of the selected tool on one line.
Example inventory: Friday $99 available adjacent, Saturday $108 available adjacent. Tool: OFFER_FRIDAY
Example inventory: Friday sold, Saturday $109 available adjacent. Tool: OFFER_SATURDAY
Example inventory: Friday seats apart, Saturday seats apart. Tool: ASK_BUYER
Inventory: """ + inventory + "\nTool:"
    plans[key]={'inventory':inventory,'raw':infer(prompt)}
(root/'last-seat/plans.json').write_text(json.dumps(plans,indent=2))
