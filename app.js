// ---------- LOGIN & REGISTER ----------
let isLogin = true;

function toggleForm(){
  const title = document.getElementById("title");
  const btn = document.getElementById("btn");
  const toggle = document.querySelector(".toggle");

  if(isLogin){
    isLogin=false;
    title.innerText="Register";
    btn.innerText="Sign Up";
    toggle.innerText="Already have an account? Login";
  } else {
    isLogin=true;
    title.innerText="Login";
    btn.innerText="Login";
    toggle.innerText="Create Account";
  }
}

function auth(event){
  event.preventDefault();
  let user = document.getElementById("user").value;
  let pass = document.getElementById("pass").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if(isLogin){
    let found = users.find(u => u.user === user && u.pass === pass);
    if(found){
      localStorage.setItem("loggedUser", user);
      window.location = "dashboard.html";
    } else {
      alert("Invalid Login");
    }
  } else {
    users.push({user, pass});
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration Successful");
    toggleForm();
  }
}

function goBack(){
  window.location.href="index.html";
}