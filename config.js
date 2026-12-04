// Reading Room: optional Firebase settings.
//
// Leave this as null for a site you share with other people. Everyone then keeps
// their own papers in their own browser (and saves them to a folder or file).
//
// Someone who wants Firebase sync can paste their own settings into the app
// instead: Instructions › Connect to Firebase for free storage. Those settings
// stay in their browser only.
//
// Only fill this in for a copy that is just for you. It sends every visitor to
// your Firebase project, e.g.
//
// window.PAPER_LIBRARY_FIREBASE = {
//   apiKey: "...",
//   authDomain: "your-project.firebaseapp.com",
//   projectId: "your-project",
//   storageBucket: "your-project.appspot.com",
//   messagingSenderId: "...",
//   appId: "..."
// };

window.PAPER_LIBRARY_FIREBASE = null;
