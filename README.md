# AI Product Lab

## [Second Listen · Try the interview coach](https://poojaahegde.github.io/ai-product-lab/second-listen.html)

Before a customer call, would your questions reveal what happened or invite agreement? Paste an English interview guide, inspect each flag, edit a suggestion and export a plain-text guide. Try the checkout, AI search and gaming samples.

The [standalone app and source](second-listen.html) works offline. Download it and open in a browser. No server, API keys, tracking or external scripts. Questions stay in memory until you refresh.

**Product decision.** A small local model keeps interview drafts on the device. It learns word and word-pair frequencies from 43 authored examples. Explicit rules catch compound questions and strong leading cues. A low score margin yields a human review flag. Rewrites use editable templates and may lose specifics. This is a lightweight ML tool, not an LLM.

**Evaluation.** Open “How does the model decide?” and run the 26 checks. The hybrid classifier matched 24 of 26 synthetic labels versus 9 for a simple opening-word rule. It deferred on two examples. This checks behavior on a small authored set, not real-world accuracy. The next test would use independently labeled interview guides and measure how often a biased question slips through as a story.

## Playtest Lens and Last Seat

Two local-first AI product demos by Pooja Hegde. Run `python3 -m http.server 8000` from this directory and open [/playtest-lens/](http://localhost:8000/playtest-lens/) or [/last-seat/](http://localhost:8000/last-seat/). No accounts or keys required.

**Playtest Lens.** Watch an original 28-second staged game session, jump to four moments, compare each saved model finding with the caption and game events, and save your correction. Qwen read the events and captions. It did not watch the pixels. The second finding contradicts itself about confusion. Review that segment before accepting its interpretation. This single scripted test does not establish accuracy on real players.

**Last Seat.** Change fictional inventory and inspect the model's proposed tool call. Booking rules enforce availability, adjacency and the all-in price; only explicit confirmation creates a simulated reservation. In the recorded run Qwen chose Friday despite a fee raising its total to $130. Inspect the trace to see the validator offer Saturday for $118. Reservations last until the scenario changes or the page reloads.

## Reproduce the model and video artifacts

On Apple Silicon, install Python 3.12, then `pip install mlx-lm pillow imageio-ffmpeg`. Run `python scripts/render_clip.py` to render the original video, then run `python scripts/render_audio.py` on macOS to mix the Samantha narration, door sounds and switch chime into the MP4. Run `python scripts/run_model.py` for new local language-model inference; the first run downloads Qwen2.5-3B-Instruct 4-bit weights. Set `MODEL_PATH` to use an existing local snapshot. Scripts overwrite the bundled results. Model/library revisions may change observations and proposed actions.

The browser replays those saved inferences and executes the interactive review and simulated reservation workflows locally.
