document.addEventListener("DOMContentLoaded", () => {
  
  const menuBtn = document.getElementById("menuBtn");
  const navMenu = document.getElementById("navMenu");

  if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
      navMenu.classList.toggle("show");
      console.log("Menu clicked");
    });
  }

  
  const changeBtn = document.getElementById("changeBtn");
  if (changeBtn) {
    changeBtn.addEventListener("click", () => {
      
      const r = Math.floor(Math.random() * 256);
      const g = Math.floor(Math.random() * 256);
      const b = Math.floor(Math.random() * 256);
      const randomColor = `rgb(${r}, ${g}, ${b})`;
      
      
      document.body.style.backgroundColor = randomColor;
    });
  }

  
  const form = document.getElementById("itemForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault(); 
      const input = document.getElementById("itemInput");
      const li = document.createElement("li");
      li.textContent = input.value;
      document.getElementById("itemList").appendChild(li);
      input.value = ""; 
    });
  }
});