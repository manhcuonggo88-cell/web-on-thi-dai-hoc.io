// Lấy modal và nút
const loginModal = document.getElementById("loginModal");
const registerModal = document.getElementById("registerModal");
const loginBtn = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");
const closeLogin = document.getElementById("closeLogin");
const closeRegister = document.getElementById("closeRegister");

// Mở modal
loginBtn.addEventListener("click", () => loginModal.classList.add("show"));
registerBtn.addEventListener("click", () =>
  registerModal.classList.add("show")
);

// Đóng modal
closeLogin.addEventListener("click", () => loginModal.classList.remove("show"));
closeRegister.addEventListener("click", () =>
  registerModal.classList.remove("show")
);

// Nhấn ngoài modal để đóng
window.addEventListener("click", (e) => {
  if (e.target === loginModal) loginModal.classList.remove("show");
  if (e.target === registerModal) registerModal.classList.remove("show");
});

// Nhấn phím Esc để đóng modal
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    loginModal.classList.remove("show");
    registerModal.classList.remove("show");
  }
});

// Mở modal
loginBtn.onclick = () => (loginModal.style.display = "block");
registerBtn.onclick = () => (registerModal.style.display = "block");

// Đóng modal
closeLogin.onclick = () => (loginModal.style.display = "none");
closeRegister.onclick = () => (registerModal.style.display = "none");

// Nhấn ngoài để đóng
window.onclick = (event) => {
  if (event.target === loginModal) loginModal.style.display = "none";
  if (event.target === registerModal) registerModal.style.display = "none";
};

// Đóng bằng ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    loginModal.style.display = "none";
    registerModal.style.display = "none";
  }
});
