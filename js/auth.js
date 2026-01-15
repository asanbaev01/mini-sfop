const loginBtn = document.getElementById("loginBtn");
const message = document.getElementById("message");

const FAKE_USER = {
  username: "user",
  password: "1234"
};

loginBtn.addEventListener("click", () => {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if(username === FAKE_USER.username && password === FAKE_USER.password){
    localStorage.setItem("loggedIn", "true");
    alert("Кирүү ийгиликтүү!");
    window.location.href = "index.html";
  } else {
    message.innerText = "Username же password туура эмес!";
  }
});
