document.addEventListener("DOMContentLoaded", () => {
  const authArea = document.getElementById("authArea");

  if (!authArea) return;

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userName = localStorage.getItem("userName");

  // ❌ Default state: SHOW LOGIN
  authArea.innerHTML = `
    <a href="login.html" class="btn">Login</a>
  `;

  // ✅ Only if user is logged in
  if (isLoggedIn && userName) {
    authArea.innerHTML = `
      <div class="profile">
        <div class="profile-icon">👤</div>
        <div class="profile-dropdown">
          <p>${userName}</p>
          <button onclick="logoutUser()">Logout</button>
        </div>
      </div>
    `;
  }
});

// LOGIN
function loginUser(e) {
  e.preventDefault();
  localStorage.setItem("isLoggedIn", "true");
  if (!localStorage.getItem("userName")) {
    localStorage.setItem("userName", "User");
  }
  window.location.href = "index.html";
}

// SIGNUP
function signupUser(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("userName", name);
  window.location.href = "index.html";
}

// LOGOUT
function logoutUser() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("userName");
  window.location.href = "index.html";
}



// PROTECT AI AGENT PAGE
if (window.location.pathname.includes("ai-agent.html")) {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  if (!isLoggedIn) {
    window.location.href = "login.html";
  }
}

function toggleMenu() {
  const nav = document.getElementById("navLinks");
  nav.classList.toggle("show");
}
