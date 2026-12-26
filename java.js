
function showMessage() {
  alert("Welcome to Coffee House! ☕");
}

function orderCoffee(coffee) {
  alert("You selected " + coffee + "! Thank you for ordering.");
}

function sendMessage(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;

  alert("Thank you " + name + "! Your message has been received.");

  event.target.reset();
}
