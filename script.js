const roles = ["Frontend Developer", "Python Developer", "Web Developer"];
  const roleElements = [
    document.getElementById("typing-role"),
    document.getElementById("typing-text")
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const currentRole = roles[roleIndex];

    // Update all target elements
    roleElements.forEach(el => {
      if (el) {
        el.textContent = isDeleting
          ? currentRole.substring(0, charIndex--)
          : currentRole.substring(0, charIndex++);
      }
    });

    // Wait before deleting
    if (!isDeleting && charIndex === currentRole.length) {
      if (roleIndex === roles.length - 1) return; // stop at last one
      setTimeout(() => isDeleting = true, 1000);
    }
    // Move to next role
    else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex++;
    }

    const speed = isDeleting ? 60 : 120;
    setTimeout(typeEffect, speed);
  }

  typeEffect();

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

document.getElementById("contact-form").addEventListener("submit", async function (e) {
  e.preventDefault(); // prevent page reload

  const form = e.target;
  const data = new FormData(form);

  const response = await fetch("https://formspree.io/f/mnndbdkk", {
    method: "POST",
    body: data,
    headers: {
      'Accept': 'application/json'
    }
  });

  if (response.ok) {
    alert("Thanks! Your message has been sent.");
    form.reset(); // Clear form fields
  } else {
    alert("Oops! Something went wrong.");
  }
});
