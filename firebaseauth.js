// Firebase imports from CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";
import {
  getFirestore,
  setDoc,
  doc
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAyw8MfLBrdNk137CI6mUIxmbZkD2kpAgU",
  authDomain: "login-2012a.firebaseapp.com",
  projectId: "login-2012a",
  storageBucket: "login-2012a.appspot.com",
  messagingSenderId: "924517904304",
  appId: "1:924517904304:web:03d56fce3645550f26b075"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth();
const db = getFirestore();

function getNextRedirect() {
  const params = new URLSearchParams(window.location.search);
  const next = params.get("next");
  if (!next) return "boot.html";
  // Basic safety: allow only relative page navigation
  if (next.includes("://") || next.startsWith("//")) return "boot.html";
  return next;
}

// Show/hide login/signup forms
window.showLogin = () => {
  document.getElementById("signup").style.display = "none";
  document.getElementById("login").style.display = "block";
};

window.showSignup = () => {
  document.getElementById("signup").style.display = "block";
  document.getElementById("login").style.display = "none";
};

// Sign Up
document.getElementById("submitSignUp").addEventListener("click", async (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!name || !email || !password) {
    alert("All fields are required!");
    return;
  }

  try {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, "user", user.uid), { name, email });

    localStorage.setItem("loggedInUserId", user.uid);
    localStorage.setItem("profile", JSON.stringify({ name, email }));

    alert("Signup successful!");
    window.location.href = getNextRedirect();
  } catch (error) {
    if (error.code === "auth/email-already-in-use") {
      alert("Email already exists!");
    } else {
      alert("Signup Failed: " + error.message);
    }
  }
});

// Sign In
document.getElementById("submitSignIn").addEventListener("click", async (event) => {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!email || !password) {
    alert("Please fill all fields!");
    return;
  }

  try {
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    localStorage.setItem("loggedInUserId", user.uid);
    localStorage.setItem("profile", JSON.stringify({ name: "", email }));

    alert("Login successful!");
    window.location.href = getNextRedirect();
  } catch (error) {
    if (error.code === "auth/invalid-credential" || error.code === "auth/wrong-password" || error.code === "auth/user-not-found") {
      alert("Invalid credentials!");
    } else {
      alert("Login Failed: " + error.message);
    }
  }
});