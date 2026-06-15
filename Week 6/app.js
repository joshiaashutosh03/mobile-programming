// Firebase Imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";

import {
  getDatabase,
  ref,
  set,
  get,
  update,
  remove
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-database.js";

// Firebase Config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "mobile-program-e0c23.firebaseapp.com",
  projectId: "mobile-program-e0c23",
  storageBucket: "mobile-program-e0c23.firebasestorage.app",
  messagingSenderId: "401724927158",
  appId: "1:401724927158:web:72a41b1c6b7948a5180a17"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

let selectedId = null;

// Add Contact
document.getElementById("addBtn").addEventListener("click", () => {

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  const id = Date.now().toString();

  set(ref(db, "contacts/" + id), {
    name,
    email
  })
  .then(() => {
    alert("Data Added");
    loadContacts();
    clearFields();
  })
  .catch(err => console.log(err));
});

// Load Contacts
function loadContacts() {

  get(ref(db, "contacts"))
    .then((snapshot) => {

      const list = document.getElementById("contactList");
      list.innerHTML = "";

      if (snapshot.exists()) {

        const data = snapshot.val();

        for (let id in data) {

          list.innerHTML += `
            <div style="border:1px solid #ccc;padding:10px;margin:10px">
              <p><b>Name:</b> ${data[id].name}</p>
              <p><b>Email:</b> ${data[id].email}</p>

              <button onclick="editContact('${id}')">
                Edit
              </button>

              <button onclick="deleteContact('${id}')">
                Delete
              </button>
            </div>
          `;
        }
      }

    })
    .catch(err => console.log(err));
}

// Edit Contact
window.editContact = function(id) {

  get(ref(db, "contacts/" + id))
    .then((snapshot) => {

      if (snapshot.exists()) {

        const data = snapshot.val();

        document.getElementById("name").value = data.name;
        document.getElementById("email").value = data.email;

        selectedId = id;
      }

    });
};

// Update Contact
document.getElementById("updateBtn").addEventListener("click", () => {

  if (!selectedId) {
    alert("Select a contact first");
    return;
  }

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  update(ref(db, "contacts/" + selectedId), {
    name,
    email
  })
  .then(() => {
    alert("Updated Successfully");
    selectedId = null;
    clearFields();
    loadContacts();
  })
  .catch(err => console.log(err));
});

// Delete Contact
window.deleteContact = function(id) {

  remove(ref(db, "contacts/" + id))
    .then(() => {
      alert("Deleted");
      loadContacts();
    })
    .catch(err => console.log(err));
};

// Clear Inputs
function clearFields() {
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
}

// Initial Load
loadContacts();