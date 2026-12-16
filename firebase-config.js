/* Conexión a Firebase de Two Design (misma base que el admin y dashboard).
   Para cada boda solo cambia defaultEventId. */
const firebaseConfig = {
  apiKey: "AIzaSyAqOZQ5YFOdhL6dblHI5wIx10m6n4xt2Fg",
  authDomain: "buenosdeseos-twodesign.firebaseapp.com",
  databaseURL: "https://buenosdeseos-twodesign-default-rtdb.firebaseio.com",
  projectId: "buenosdeseos-twodesign",
  storageBucket: "buenosdeseos-twodesign.firebasestorage.app",
  messagingSenderId: "577908051871",
  appId: "1:577908051871:web:27fbd4e06b3d18da14b7aa"
};

const config = {
  event: {
    defaultEventId: "gabrielayjuanjose2027",
    databaseURL: "https://buenosdeseos-twodesign-default-rtdb.firebaseio.com",
    eventIdParam: "eventId",
    legacyFallback: { read: false, write: false, subscribe: false }
  },
  pareja: {
    nombres: "Gabriela María & Juan José",
    fecha: "17-04-2027",
    fechaVisible: "17.04.2027"
  }
};

window.config = config;
window.firebaseConfig = firebaseConfig;
