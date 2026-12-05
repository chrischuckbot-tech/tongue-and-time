# Tongue & Time

[Open Tongue & Time on GitHub Pages](https://chrischuckbot-tech.github.io/tongue-and-time/).

Explore 500 words in 239 homophone sets. Search the index to hear a present-day pronunciation or filter it to the 16 pairs with historical timelines. Drag to an era to see its pronunciation, play each word individually, or enable **Play on era change** to hear both pronunciations when you choose a new stop or release the slider.

Run `python3 -m http.server 8000` from this directory and open [the local app](http://localhost:8000/). The site uses static files and relative asset URLs, so GitHub Pages can publish it from the root of `main` without a build.

The historical data lives in `corpus.mjs` and `timelines.mjs`. The era dates are approximate, and each stop presents one possible pronunciation. The wider index in `catalog.mjs` draws on [CMUdict](https://github.com/cmusphinx/cmudict/tree/74790861f652b15e4ac49015a90074ad62a27690), with dictionary sources for *cereal / serial* and *thyme / time* in the app. The [CMUdict license](assets/CMUdict-LICENSE.txt) accompanies the data. Audio clips were synthesized with eSpeak NG from phoneme inputs.

The [gramophone engraving](assets/gramophone.webp) was created with the built-in ImageGen tool.

<details>
<summary>Illustration prompt</summary>

A single landscape 3:2 antique editorial copperplate print for a digital exhibit about the history of spoken English. Tight still life of an early brass gramophone's large flared horn pointing up to the right, with a small stack of timeworn open and closed hardcover folios beneath it, a tiny curling sheet of paper, fine etched radiating concentric lines in the background suggesting sound waves. Render entirely as an authentic nineteenth-century intaglio etching in subdued dark sepia / ochre ink, extremely fine crosshatching and worn ink texture. Large composition fills the frame's central 80%, naturally fades into a clean off-white ivory paper background on all four sides, including at the bottom, uniformly lit and flat, no heavy stains. Isolated image with no frame, no border, no letters, type, numbers or words, no gradients besides subtle paper texture, no photorealism, no modern objects. Elegant museum archive specimen.

</details>
