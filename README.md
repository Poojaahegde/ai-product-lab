# AI Product Lab

[Watch Playtest Lens](https://poojaahegde.github.io/ai-product-lab/playtest-lens.html) · [Try Last Seat](https://poojaahegde.github.io/ai-product-lab/last-seat.html) · [Review interview questions](https://poojaahegde.github.io/ai-product-lab/second-listen.html)

I built three ways to check an AI suggestion before acting on it. Each demo works from this checkout. Run `python3 -m http.server 8000 --bind 127.0.0.1` in the repository root and open [the local index](http://127.0.0.1:8000/), or go straight to [Playtest Lens](http://127.0.0.1:8000/playtest-lens.html), [Last Seat](http://127.0.0.1:8000/last-seat.html) or [Second Listen](http://127.0.0.1:8000/second-listen.html).

## Playtest Lens

At six seconds, the player tries the same door twice. Compare the [session events](session.json) with the [saved inference](findings.json). The model saw event text and captions, not pixels. Jump to 21 seconds and ask whether the same intervention would help. This is one scripted clip. It cannot establish performance with real players.

## Last Seat

The [saved plans](plans.json) include a Friday booking that exceeds the budget once fees are included. The validator checks inventory, adjacency and total price before asking for confirmation. [Read the standalone implementation](last-seat.html). Nothing is charged.

## [Second Listen · Try the interview coach](https://poojaahegde.github.io/ai-product-lab/second-listen.html)

Before a customer call, would your questions reveal what happened or invite agreement? Paste an English interview guide, inspect each flag, edit a suggestion and export a plain-text guide. Try the checkout, AI search and gaming samples.

The [standalone app and source](second-listen.html) works offline. Download it and open in a browser. No server, API keys, tracking or external scripts. Questions stay in memory until you refresh.

**Product decision.** A small local model keeps interview drafts on the device. It learns word and word-pair frequencies from 43 authored examples. Explicit rules catch compound questions and strong leading cues. A low score margin yields a human review flag. Rewrites use editable templates and may lose specifics. This is a lightweight ML tool, not an LLM.

**Evaluation.** Open “How does the model decide?” and run the 26 checks. The hybrid classifier matched 24 of 26 synthetic labels versus 9 for a simple opening-word rule. It deferred on two examples. This checks behavior on a small authored set, not real-world accuracy. The next test would use independently labeled interview guides and measure how often a biased question slips through as a story.

Run `node evaluate.cjs` to inspect the two cases that went to review. [Classifier](model.js) · [Tests](evaluate.cjs) · [Interface](app.js). To regenerate the standalone coach from the template, run `python3 build.py`.

## Reproduce the recorded runs

The root-level copies of [model inference](run_model.py), [rendering](render_clip.py) and [narration](render_audio.py) are for inspection. To run these scripts with their original relative paths, extract [the complete source](Playtest-Lens-and-Last-Seat.zip) and change into the extracted `ai-product-lab` folder first.



On Apple Silicon, install Python 3.12, then `pip install mlx-lm pillow imageio-ffmpeg`. Run `python scripts/render_clip.py` to render the original video, then run `python scripts/render_audio.py` on macOS to mix the Samantha narration, door sounds and switch chime into the MP4. Run `python scripts/run_model.py` for new local language-model inference; the first run downloads Qwen2.5-3B-Instruct 4-bit weights. Set `MODEL_PATH` to use an existing local snapshot. Scripts overwrite the bundled results. Model/library revisions may change observations and proposed actions.

The browser replays those saved inferences and executes the interactive review and simulated reservation workflows locally.
