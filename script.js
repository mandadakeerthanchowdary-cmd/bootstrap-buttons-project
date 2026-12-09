const messageButton = document.getElementById("messageButton");
const message = document.getElementById("message");

messageButton.addEventListener("click", () => {
  message.textContent = "Great! Your Bootstrap button is working.";
});
