// SmartHome+ JavaScript
// Handles animations, form validation, and device details

document.addEventListener("DOMContentLoaded", () => {
  const faders = document.querySelectorAll(".fade-in");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if(entry.isIntersecting){
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.15 });

  faders.forEach((el) => observer.observe(el));

  const year = document.getElementById("year");
  if(year){
    year.textContent = new Date().getFullYear();
  }

  const form = document.getElementById("contactForm");
  if(form){
    form.addEventListener("submit", function(event){
      event.preventDefault();

      const name = document.getElementById("name");
      const email = document.getElementById("email");
      const message = document.getElementById("message");
      const nameError = document.getElementById("nameError");
      const emailError = document.getElementById("emailError");
      const messageError = document.getElementById("messageError");
      const successBox = document.getElementById("successBox");

      let valid = true;
      nameError.textContent = "";
      emailError.textContent = "";
      messageError.textContent = "";
      successBox.style.display = "none";

      if(name.value.trim().length < 2){
        nameError.textContent = "Please enter your full name.";
        valid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if(!emailPattern.test(email.value.trim())){
        emailError.textContent = "Please enter a valid email address.";
        valid = false;
      }

      if(message.value.trim().length < 10){
        messageError.textContent = "Message must be at least 10 characters.";
        valid = false;
      }

      if(valid){
        successBox.style.display = "block";
        form.reset();
      }
    });
  }

  const signupPassword = document.getElementById("newPassword");
  if(signupPassword){
    const requirements = [
      {
        element: document.getElementById("reqLength"),
        test: (value) => value.length >= 8
      },
      {
        element: document.getElementById("reqUpper"),
        test: (value) => /[A-Z]/.test(value)
      },
      {
        element: document.getElementById("reqLower"),
        test: (value) => /[a-z]/.test(value)
      },
      {
        element: document.getElementById("reqNumber"),
        test: (value) => /[0-9]/.test(value)
      },
      {
        element: document.getElementById("reqSpecial"),
        test: (value) => /[^A-Za-z0-9]/.test(value)
      }
    ];

    const updatePasswordRequirements = () => {
      const passwordValue = signupPassword.value;

      requirements.forEach((requirement) => {
        const isValid = requirement.test(passwordValue);
        requirement.element.classList.toggle("valid", isValid);
        requirement.element.classList.toggle("invalid", !isValid);
      });
    };

    signupPassword.addEventListener("input", updatePasswordRequirements);
    updatePasswordRequirements();
  }
});

function toggleText(id){
  const item = document.getElementById(id);
  if(item.style.display === "block"){
    item.style.display = "none";
  } else {
    item.style.display = "block";
  }
}
