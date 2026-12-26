# Roman Gods and Cults

**Live page:** [Roman Gods and Cults on Winchester Rogue Traders](https://www.winchesterrtt.com/roman-gods). More Roman research tools: [People of the Roman World](https://www.winchesterrtt.com/roman-names), [Roman History Timeline](https://www.winchesterrtt.com/roman-history-timeline), [Roman Military Units and Postings](https://www.winchesterrtt.com/roman-military-units), [Roman Offices, Ranks and Priesthoods](https://www.winchesterrtt.com/roman-offices) and the [Winchester Rogue Traders home page](https://www.winchesterrtt.com/).

A searchable list of 889 gods, goddesses, spirits and cults of the Roman world: Roman, Greek, mystery and eastern, and provincial (Celtic, Germanic, Iberian, Punic, Thracian), with other names, what people prayed for, rites, festivals, priesthoods, sacred sites and inscription counts. It is a companion to *People of the Roman World* and the Roman Military Units list.

## What you can search

- **Name:** any spelling, the Roman name or the other names the god was known by (Iuppiter, Zeus, Tinia).
- **Place:** sacred sites and the places where inscriptions to the god were found (Britain and the Empire).
- **Worshipped for, rites, symbols, festival or priest:** free words.
- **Filters:** group, kind of being, sphere (domain), gender of the god, worshippers (men only, women only), how widely worshipped, culture of origin.
- **Sort:** by name, by inscriptions in the Empire or Britain, or list order. Click a row for the full entry.

## How the site works

There is no server and no database. `index.html` and `app.js` read one file, `data/deities.json` (about 0.3 MB), and search it in the browser. The file is built from `Ancient_Deities_and_cults.txt` by `scripts/build_site_data.py` in the `Roman_Gods` project folder.

## Files

- `index.html`, `app.js`: the page.
- `data/deities.json`: the data.
- `LICENSE`, `README.md`, `readme.txt`, `SEO_Info.txt`, `.nojekyll`: licence, descriptions, web page names and a GitHub Pages setting.

## Updating the site

1. Edit the entries in the project's scripts and rebuild the list (`python -I scripts\build_deities.py`).
2. Run `python -I scripts\build_site_data.py` in the project folder.
3. Upload the changed files in `WebFiles` to the GitHub repository.

## Putting it on GitHub Pages

1. Use the public repository `Roman_Deities_and_Demigods` (https://github.com/winchesterrtt-sudo/Roman_Deities_and_Demigods).
2. Upload everything inside `WebFiles` (index.html, app.js, data, LICENSE, README.md, .nojekyll) to the root.
3. Settings, then Pages: deploy from the `main` branch, `/ (root)` folder.
4. Embed it in Squarespace with the code in `SEO_Info.txt`.

Ancient texts: Appian, Arrian, Athenaeus, Ausonius, Cassius Dio, Cicero, Diogenes Laertius, Herodian, Josephus, Juvenal, Livy, Lucian, Martial, Ovid, Philostratus, Plutarch, Silius Italicus, Statius, Suetonius, Tacitus, Valerius Maximus and Xenophon were read in the digital editions of the Perseus Digital Library (https://www.perseus.tufts.edu/, CC BY-SA 4.0). Athenaeus is the translation by C. D. Yonge (1854). Letters of Cassiodorus: the translation by Thomas Hodgkin (1886), from Project Gutenberg. The small gods of birth, childhood, marriage, farming and the house come from the fragments of Varro's Divine Antiquities in the edition of R. Agahd (Leipzig, 1898), with the ancient writers who quote them, in the texts of The Latin Library. Coins: Online Coins of the Roman Empire (OCRE) and Coinage of the Roman Republic Online (CRRO), American Numismatic Society (https://numismatics.org/ocre/, ODbL 1.0). Artemidorus, Galen, Philo and Polyaenus were read in the First1KGreek editions of the Open Greek and Latin Project (CC BY-SA 4.0). Aurelius Victor, Catullus, Claudian, Curtius Rufus, the Epitome de Caesaribus, Festus, Horace, Lucan, Macrobius, Persius, Propertius, Rutilius Namatianus and Tibullus were read in the Latin texts of the Tesserae Project (UB Public License 1.0). Other authors come from The Latin Library and from older translations, out of copyright. Facts were taken from these texts and put in new words.

&copy; 2026 Mark Vickery. Licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
