// Dark mode toggle
document.querySelector('.toggle-theme').addEventListener('click', () => {
  if (document.body.dataset.theme === "dark") {
    document.body.dataset.theme = "light";
    document.documentElement.style.setProperty("--bg-color", "#f4f4f4");
    document.documentElement.style.setProperty("--text-color", "#000");
  } else {
    document.body.dataset.theme = "dark";
    document.documentElement.style.setProperty("--bg-color", "#121212");
    document.documentElement.style.setProperty("--text-color", "#fff");
  }
});

// Contact form submission
document.querySelector('form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Message sent! (Connect to EmailJS for real emails)');
});


// Play click sound on social icon click
const socialIcons = document.querySelectorAll('.social-icon');
const clickSound = document.getElementById('clickSound');

socialIcons.forEach(icon => {
  icon.addEventListener('click', () => {
    clickSound.currentTime = 0;
    clickSound.play();
  });
});



