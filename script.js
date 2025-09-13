
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;
  let status = document.getElementById("formStatus");

  if(email && message){
    status.innerText = "Message sent successfully!";
    status.style.color = "green";
    this.reset();
  } else {
    status.innerText = "Please fill in all fields.";
    status.style.color = "red";
  }
});
