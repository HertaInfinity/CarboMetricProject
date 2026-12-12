document.getElementById("getStartedBtn").addEventListener("click", () => {
  document.getElementById("popupContainer").style.display = "flex";
});

document.getElementById("toSignup").addEventListener("click", () => {
  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("signupForm").classList.remove("hidden");
});

document.getElementById("toLogin").addEventListener("click", () => {
  document.getElementById("signupForm").classList.add("hidden");
  document.getElementById("loginForm").classList.remove("hidden");
});

document.getElementById("signupBtn").addEventListener("click", () => {
  // Placeholder for user signup logic
  alert("Signup successful! Please log in.");
  document.getElementById("signupForm").classList.add("hidden");
  document.getElementById("loginForm").classList.remove("hidden");
});

document.getElementById("loginBtn").addEventListener("click", () => {
  // Placeholder for actual login logic
  window.location.href = "/dashboard";
});
