function greetUser() {
  let name = document.getElementById("nameInput").value;

  if (name === "") {
    document.getElementById("message").innerHTML =
      "Please enter your name!";
  } else {
    document.getElementById("message").innerHTML =
      "Hello, " + name ;
  }
}