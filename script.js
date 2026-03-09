
//login page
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




