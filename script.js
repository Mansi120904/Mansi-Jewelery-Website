// Navbar Toggle
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}

// Contact Form Validation
document.getElementById("contactForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name.length < 3) {
    alert("Name must be at least 3 characters.");
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Enter a valid email.");
    return;
  }

  if (message.length < 10) {
    alert("Message must be at least 10 characters.");
    return;
  }

  alert("Thank you! Your message has been submitted.");
  this.reset();
});
