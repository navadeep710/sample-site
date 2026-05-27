function signup() {
    const username = document.getElementById("signupUsername").value;
    const password = document.getElementById("signupPassword").value;
  
    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }
  
    const user = {
      username: username,
      password: password,
    };
  
    localStorage.setItem("user", JSON.stringify(user));
  
    alert("Signup successful!");
  
    window.location.href = "login.html";
  }
  
  function login() {
    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;
  
    const storedUser = JSON.parse(localStorage.getItem("user"));
  
    if (!storedUser) {
      alert("No user found. Please signup first.");
      return;
    }
  
    if (
      username === storedUser.username &&
      password === storedUser.password
    ) {
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("loggedInUser", username);
  
      alert("Login successful!");
  
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid username or password");
    }
  }
  
  function logout() {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("loggedInUser");
  
    window.location.href = "index.html";
  }
  
  function checkLogin() {
    const loggedIn = localStorage.getItem("loggedIn");
  
    const protectedPages = ["dashboard.html", "about.html"];
  
    const currentPage = window.location.pathname.split("/").pop();
  
    if (protectedPages.includes(currentPage) && loggedIn !== "true") {
      window.location.href = "login.html";
    }
  }
  
  function showWelcome() {
    const welcomeText = document.getElementById("welcomeText");
  
    if (welcomeText) {
      const user = localStorage.getItem("loggedInUser");
  
      welcomeText.innerText = `Welcome, ${user}!`;
    }
  }
  
  checkLogin();
  showWelcome();