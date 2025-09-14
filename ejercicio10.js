// Ejercicio 10: Adivina el número
// Consigna:
// Crea un programa donde la computadora seleccione un número al azar entre 1
// y 10. Luego, pide al usuario que adivine el número hasta 3 intentos. Si el usuario
// acierta en cualquiera de los intentos, muestra un mensaje de felicitación y detén
// los intentos restantes. Si no acierta después de los 3 intentos, muestra el
// número secreto. Usa un for para resolver este ejercicio.

//Queremos que el programa:
// 1. 	Genere un número secreto entre 1 y 10
// 2. 	Le dé al usuario 3 intentos para adivinarlo
// 3. 	Felicite si acierta, o revele el número si no lo logra

let numeroSecreto = Math.floor(Math.random() * 10) + 1; // Genera un número aleatorio entre 1 y 10

let intentos = 3; // Define el número de intentos permitidos
console.log("¡Bienvenido al juego de adivinar el número! Tienes 3 intentos para adivinar el número secreto entre 1 y 10.");

for (let i = 1; i <= intentos; i++) { // Ciclo for para los intentos
  let intentoUsuario = parseInt(prompt(`Intento ${i} de ${intentos}: Adivina el número (entre 1 y 10):`)); // Solicita al usuario un intento

  // Validación: ¿el número ingresado es válido?
  if (isNaN(intentoUsuario) || intentoUsuario < 1 || intentoUsuario > 10) {
    console.log("Entrada inválida. Debes ingresar un número entre 1 y 10.");
    i--; // No cuenta este intento
    continue; // Vuelve a pedir el número
  }

  if (intentoUsuario === numeroSecreto) { // Verifica si el intento es correcto
    console.log("¡Felicidades! Has adivinado el número secreto."); // Mensaje de felicitación
    break; // Sale del ciclo si el usuario acierta
  } else if (i === intentos) { // Si es el último intento y no acertó
    console.log(`Lo siento, no has adivinado el número. El número secreto era ${numeroSecreto}.`); // Revela el número secreto
  } else {
    console.log(" No es correcto. Intenta de nuevo."); // Mensaje para intentar de nuevo
  }
} 