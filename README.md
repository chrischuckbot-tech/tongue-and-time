# Tongue & Time

[Open Tongue & Time on GitHub Pages](https://chrischuckbot-tech.github.io/tongue-and-time/).

An interactive history of English homophones. Choose a pair, drag across five points on the timeline, then play each pronunciation individually or hear both in sequence. Enable **Play on era change** to hear both pronunciations when you choose a new stop or release the slider.

Run `python3 -m http.server 8000` from this directory and open [the local app](http://localhost:8000/). The site uses static files and relative asset URLs, so GitHub Pages can publish it from the root of `main` without a build.

The timeline data lives in `corpus.mjs`. Each entry links to a bundled MP3 synthesized with eSpeak NG from phoneme inputs. The era dates are approximate, and each stop presents one possible pronunciation. References are available in the app.
