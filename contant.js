const form = document.getElementById('eventForm');
const errorMsg = document.getElementById('errorMsg');
const successMsg = document.getElementById('successMsg');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const event = document.getElementById('event').value;

  const emailRegex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (!name || !email || !event) {
    errorMsg.textContent = "⚠️ Please fill in all fields.";
    errorMsg.style.display = "block";
    successMsg.style.display = "none";
    return;
  }

  if (!emailRegex.test(email)) {
    errorMsg.textContent = "⚠️ Please enter a valid email address.";
    errorMsg.style.display = "block";
    successMsg.style.display = "none";
    return;
  }

errorMsg.style.display = "none";
successMsg.style.display = "block";

  form.reset();
});
