document.getElementById("loginBtn").addEventListener("click", function () {

    const userName = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(userName === "admin" && password === "admin123"){
        window.location.href = "home.html";
    }
    else{
        alert("Wrong Username or Password");
    }

});


// script.js
// document.addEventListener("DOMContentLoaded", function() {
//     const loginBtn = document.getElementById("loginBtn");
//     const userName = document.getElementById("username");
//     const password = document.getElementById("password");

//     loginBtn.addEventListener("click", function () {
//         if(userName.value === "admin" && password.value === "admin123"){
//             window.location.href = "home.html";
//         } else {
//             alert("Wrong Username or Password");
//         }
//     });
// });

