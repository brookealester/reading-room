# Reading Room

A free, private library for scientific papers. Add a paper by PMID, DOI, BibTeX, RIS or PDF, take
notes, tag it, sort it into projects, and search by author, tag, reading status or any word in your
notes.

- No account and nothing to install. It runs in your browser.
- **Your papers stay with you.** They are kept in your own browser and in the folder or file you
save to. Nothing is sent to the site's owner or anyone else.
- Paper details autofill from **PubMed** and **Crossref**, which are free public records.
- The **Instructions** tab at the top of the app explains everything below in more detail.

<img src="screenshot-2026-12.png" width="600" alt="Reading Room showing a library of six papers as cards, with reading status, tags and author filters on the left">

## Latest update (December 2026)

- **A cleaner look**, with new fonts and a **Softer** contrast option in **Appearance** if black on white
feels too stark.
- **Edit notes in place:** click on your notes to edit them right there as opposed to re-opening the
"Add Paper" window.
- **Export your notes to Word** from the Notes tab.
- **More ways to sort:** date added, date edited, year, title or journal, each in either direction.
- **Tag colors:** pick a palette (Theme, Rainbow, Warm, Cool or Plain) or give any tag its own color.
- **Projects:** drag tabs to reorder them, extra projects go in a **more projects** menu, and long
names are shortened (hover to see the full name).
- **Store more PDFs:** ReadingRoom saves your PDFs in a separate folder with its own naming convention
for more storage and easy backup restoration. After restoring a backup on another computer,
**Import › Connect a PDF folder** links each paper back to its PDF.

Using an older version? See [Updating from an older version](#updating-from-an-older-version).

## How to use

**Open it online**

1. Go to https://brookealester.github.io/reading-room/ in Chrome, Edge, Firefox or Safari.
2. Click **Add paper** and paste a PMID or DOI, or drop in a PDF, RIS or BibTeX file.
3. Click **Save** and choose how to keep your library (see [Saving your library](#saving-your-library)).

   Next time, open the same link in the same browser, or open your saved file.

**Or open it from your own computer**

1. On this page, click **Code › Download ZIP**.
2. Unzip it and move the folder somewhere you'll keep it, such as OneDrive.
3. Double-click `index.html`. It opens in your browser and works the same way.
4. Click **Save** to keep your library, as above.

Everything works from your own computer except Firebase sign-in, which needs the online link.

## Features

- **Add papers** by PMID, DOI, BibTeX, RIS or a PDF. The title, authors, journal and year fill in
for you. The corresponding author (or, if none is set, the last author) is shown in **bold**.
- **Notes, tags and reading status.** Click a note on a card or list row to edit it right there.
New papers start as "Read"; each status has its own color (To read amber, Reading blue, Read green).
- **Notes tab:** all your notes in one place, like a diary, newest first. Each note links to its
paper, shows its first 10 lines (**Show more** for the rest) and can be edited in place. Search them,
or show just one project's notes. **Export to Word** saves them as a Word document with each paper's
details and links.
- **Search and filter** by any word, author (the most frequent authors are listed first), tag or
status. Switch between **Cards** and **List**.
- **Projects:** extra tabs for groups of papers, such as a thesis chapter or a grant. Every paper
stays in **Library** too. Pick projects when you add a paper, or drag a card onto a project's tab.
The newest project comes first; drag tabs to rearrange them. Projects that don't fit on one line go in
a **more projects** menu.
- **Select and/or export** papers as CSV (Excel), EndNote XML, RIS (Zotero, Mendeley), BibTeX or Word,
or delete the selected papers (or all of them) at once, with Undo.
- **Import** (its own button at the top) a library from EndNote, Zotero, Mendeley or PubMed (RIS,
BibTeX, EndNote XML or .nbib). Notes and keywords come across. Duplicates are skipped.
- **Copy citation** in APA, MLA, Chicago, Vancouver, Harvard, Nature or BibTeX.
- **No duplicates:** the same paper (matched by DOI, PMID or title) can't be added twice.
- **PDFs:** attach a PDF to a paper and open it from the paper's card. Reading Room can keep a copy, or
save each PDF into a folder on your computer named after its paper (for example
`Hammond 2019 Immunity - Microglia prune synapses.pdf`) and keep only the name.
**Import › Connect a PDF folder** links a folder of PDFs to their papers by their file names. Chrome
and Edge save into the folder for you; Firefox and Safari download the named PDF for you to move there.
PDFs you attached before switching to a folder can be moved there with **Save › PDFs you attach › Move
them to the folder** (in Firefox and Safari they download as one .zip, already named, to unzip into the
folder).
- **Make it yours:** click the name at the top to rename your library. **Appearance** sets the
color, light or dark mode, contrast (standard or softer), fonts and tag colors (a palette: Theme,
Rainbow, Warm, Cool or Plain, plus your own color for any single tag). Your choices are saved with
your library. The default is a journal-style look in light blue, with Source Serif 4 headings and
Source Sans 3 text.

## Saving your library

Your papers are kept in the browser as you work. Click **Save** to keep your own copy as well:

| Browser | How it saves |
|---|---|
| Chrome, Edge | **Choose a folder** once (for example in OneDrive). After that, every change is saved there automatically: `Reading Room.html` (the app), `reading-room-data.js` (papers, notes and settings) and a `pdfs` folder. |
| Firefox, Safari, others | **Download library file** saves one `Reading Room.html` with the app and all your papers inside it, and your PDFs too if you tick the box. Download it again after you make changes. |

A red **Not saved to a file yet** note at the top means you have changes that are not saved. If you
try to close the tab with unsaved changes, the browser asks first.

**On another computer:** put the folder or file in OneDrive, Google Drive, Dropbox or iCloud Drive.
On the other computer, open it from the synced folder, not from the cloud's website. When two
copies differ, the newer edit of each paper wins, and deletions carry over.

**Backups:** **Save › Download backup (.json)** saves your papers and notes, without PDFs.
**Import › Open a library or backup file** brings papers in from a backup, a library file or a
folder's data file. It does not add a second copy of papers you already have.

## Updating from an older version

Your papers carry over, but make a backup first to be safe:

1. **In the version you use now**, click **Save › Download backup (.json)**. If the app keeps your
   PDFs (within the html rather than a folder on your computer), also click **Save › Download library
   file** with **Include PDFs** ticked, because backups don't include PDFs.
2. **Open the new version.**
   - **Online:** open https://brookealester.github.io/reading-room/ as usual. If it still looks old,
     press Ctrl+F5 (Cmd+Shift+R on a Mac) to reload it.
   - **From your computer:** download the ZIP again (**Code › Download ZIP**) and open the new
     `index.html`.
3. **If your papers are not there**, click **Import › Open a library or backup file** and choose the
   backup, or the library file if you saved one with your PDFs. Papers you already have are not added
   twice.
4. **If you save to a folder** (Chrome, Edge), click **Save** and choose the same folder again. This
   puts the new version of `Reading Room.html` in that folder; open that file from then on.
5. **If your PDFs are in a folder on your computer**, click **Import › Connect a PDF folder** and pick
   it.

Your Appearance choices carry over. If you were still using the old default fonts, they switch to the
new ones; you can change them back in **Appearance**.

## Firebase (optional)

Firebase can sync your library between computers and your phone automatically, with Google sign-in.
It is free for personal use. Each person uses their **own** Firebase project, so nobody else can see
their papers. The full steps, the security rules and a box to paste your settings into are in
**Instructions › Connect to Firebase for free storage (optional)**. In short:

1. Create a Firebase project. Turn on **Authentication › Google** and create a **Firestore**
   database in production mode.
2. Paste the rules from the Instructions tab into **Firestore › Rules**, with your Google email.
3. Register a web app and copy its `firebaseConfig`.
4. Add the site's address (for example `YOUR-USERNAME.github.io`) to
   **Authentication › Settings › Authorized domains**.
5. Open the site, paste the config in the Instructions tab, click **Connect** and sign in.

Google sign-in needs the app to be opened from a website, not from a file on your computer. Your
settings stay in your browser only. PDFs are never uploaded to Firebase.

**Free limits (Spark plan):** about 1 GB of storage, 50,000 reads and 20,000 writes per day. One
paper with notes is about 5 KB, which is room for roughly 200,000 papers.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `config.js` | Optional Firebase settings (`null` by default) |
| `screenshot-2026-12.png` | The picture at the top of this page |

## Credits

Paper details come from the [PubMed E-utilities](https://www.ncbi.nlm.nih.gov/books/NBK25501/) and
the [Crossref API](https://www.crossref.org/documentation/retrieve-metadata/rest-api/). PDFs are
read with [PDF.js](https://mozilla.github.io/pdf.js/). Optional sync uses
[Firebase](https://firebase.google.com/). Fonts are from [Google Fonts](https://fonts.google.com/).

## License

MIT. See [LICENSE](LICENSE).
