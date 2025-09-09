// Ejercicio 1: Diferencias entre `var` y `let`
function displayMessage() {
    var message = "hello, world!";
    if(true) {
        let message= "hello, JavaScript!";
        console.log(message)
       }
       console.log(message)
  }
  
  // Llama a la función
  displayMessage();