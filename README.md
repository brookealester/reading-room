# Reading Room

A personal library of scientific papers. Add a paper by PMID, DOI, BibTeX, RIS or PDF, take notes,
tag it, and search or filter by author, tag, reading status or any word in your notes.

- Paper details come from **PubMed** and **Crossref** (free public records). No AI is used.
- It is one HTML file. Double-click it to use it; nothing to install.
- The app has an **Instructions** tab with everything below, in more detail.

## Saving your library

Papers are always kept in the browser as you work. Click **Save** to keep your own copy:

| Browser | How it saves |
|---|---|
| Chrome, Edge | **Choose a folder** once (for example in OneDrive). Every change is written there automatically: `Reading Room.html` (the app), `reading-room-data.js` (papers and notes) and `pdfs/`. |
| Firefox, Safari, any | **Download library file** gives one `Reading Room.html` with the app and all papers inside (PDFs too, if ticked). Move it to your OneDrive folder and open it from there. |

If there are unsaved changes when you close the tab, the browser asks first. An orange dot next to
**Save** means something is not saved yet.

**Other computers:** put the folder or file in OneDrive, Google Drive, Dropbox or iCloud Drive.
Open it from the synced folder on the other computer, not from the cloud's website. When two
copies differ, the newer edit of each paper wins and deletions carry over.

**Backups:** **Save › Download backup (.json)** saves papers and notes (no PDFs). **Open a backup
or library file** brings papers in from a backup, a library file or a folder's data file, without
doubling papers you already have.

## Firebase (optional)

Firebase syncs the library between computers and your phone by itself, with Google sign-in. It
needs the app to be on a website, such as GitHub Pages. Google sign-in does not work on a file
opened from your computer. The full steps, the Firestore rules and a box to paste your
`firebaseConfig` into are in **Instructions › Connect to Firebase**. In short:

1. Create a Firebase project. Turn on **Authentication › Google** and create a **Firestore**
   database in production mode.
2. Paste the rules from the Instructions tab into Firestore › Rules, with your Google email.
3. Register a web app and copy its `firebaseConfig`.
4. Upload the HTML file to a GitHub repository as `index.html` and turn on GitHub Pages.
5. Add `YOUR-USERNAME.github.io` to Authentication › Settings › Authorized domains.
6. Open the site, paste the config in the Instructions tab, click **Connect** and sign in.

You can also put the config in `config.js` next to the HTML file instead. The comment in that file
shows how. The apiKey in the config is safe to publish: the Firestore rules protect your data.

PDFs are never uploaded to Firebase; they stay in each browser (and in your folder or library
file).

**Free limits (Spark plan):** about 1 GB of storage, 50,000 reads and 20,000 writes per day. One
paper with notes is about 5 KB, so roughly 200,000 papers.

## Other features

- **Import from EndNote, Zotero or Mendeley:** export your library there as RIS, BibTeX or EndNote
  XML, then **Save › Choose a file to import**. Notes and keywords come across; duplicates are skipped.
- **Projects:** extra tabs for groups of papers (every paper stays in Library). Pick projects when
  adding a paper, drag cards onto a project's tab, or add many at once from **Select and/or export**.
- **Select and/or export** papers and export them as CSV (Excel), EndNote XML, RIS (Zotero, Mendeley) or BibTeX.
- **Copy citation** in APA, MLA, Chicago, Vancouver, Harvard, Nature or BibTeX.
- The same paper (by DOI, PMID or title) can't be added twice.
- Click the name at the top to rename the library. **Appearance** sets color, light/dark and fonts, and is saved with the library.
  **Cards / List** switches the view.
- Reading statuses and tags each have their own color.
