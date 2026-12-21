// Firebase web app settings for the "Emy Astro" project (Google sign-in and saved birth data).
// These values only identify the project; they are meant to be public in the site's code.
// Access is protected by Firestore rules (each signed-in visitor reads and writes only their own data)
// and by the authorized domains list in Firebase Authentication.
export const firebaseConfig = {
  apiKey: 'AIzaSyD-5K0upDThv-znJc_an0SASzXvXAVf6Gs',
  authDomain: 'emy-astro.firebaseapp.com',
  projectId: 'emy-astro',
  storageBucket: 'emy-astro.firebasestorage.app',
  messagingSenderId: '301855619871',
  appId: '1:301855619871:web:7de27a7d671772eec3ce2a',
};
