
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
  import {getDatabase,ref,set,get,update,remove} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-database.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries
  


  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyBGeD6qPZ7SCY_LojFsPEi0GbHHMKqjG00",
    authDomain: "mobile-program-e0c23.firebaseapp.com",
    projectId: "mobile-program-e0c23",
    storageBucket: "mobile-program-e0c23.firebasestorage.app",
    messagingSenderId: "401724927158",
    appId: "1:401724927158:web:72a41b1c6b7948a5180a17"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db = getDatabase(app);

  console.log(db)

  

// Function to write user data to Firebase Realtime Database
function writeUserData(userId, firstname, lastname,age,phoneNumber,gender,email,address,field,year) {
    // Create a reference/points to 'users/{userId}' and set the data
    set(ref(db, 'users/' + userId), {
      firstname: firstname,      
      lastname: lastname,
      age: age,
      phoneNumber: phoneNumber,
      gender: gender,
      email: email,
      address: address,
      field: field,
      year: year
      
    })
    
}

writeUserData(1, "Aashutosh", "Joshi",22,9738136437,"Male","joshi.aashutosh03@gmail.com","Nepal","BscIt","3rd")
writeUserData(2, "Adhibhoo", "Pandey",23,9738136347,"Male","pandey.adbhibhoo@gmail.com","Nepal","BscIt","3rd")


// // ref(db, 'users') points to the users path.
// // get(userRef) gets the data at that path.
// // snapshot.forEach(...) loops over each child node (each user).
// // childsnapshot.val() gives the actual data (name and email), which is printed.
 function readUser(){
     const userRef = ref(db,'users')

     get(userRef).then((snapshot)=>{
         snapshot.forEach((childsnapshot)=>{
             console.log(childsnapshot.val());
         })
     })
 }
 readUser();


// function updateUserData(userId, updatedData) {
//   const userRef = ref(db, 'users/' + userId);  
//   update(userRef, updatedData)
//     .then(() => {
//       console.log("User updated successfully");
//     })
//     .catch((error) => {
//       console.error("Error updating user:", error);
//     });
// }
// // Example usage:
// updateUserData(1, {firstname: "Aashutosh", lastname: "Joshi",email:"joshi.aashutosh03@gmail.com"});



// function deleteUserData(userId) {
// const userRef = ref(db, 'users/' + userId);
// remove(userRef)
//   .then(() => {
//     console.log("User deleted successfully");
//   })
//   .catch((error) => {
//     console.error("Error deleting user:", error);
//  });
//}

// // // // // // // // // Example usage:
//deleteUserData(1);

// //console.log("Added! Good")