//Ejercicio 1: ¿Positivo, negativo o cero?
//Consigna:
//Vamos a trabajar con números y aprender a clasificarlos. Escribe un programa
//que le pida al usuario un número cualquiera. El programa deberá analizar si el
//número ingresado es positivo, negativo o cero. Utiliza estructuras if para
//resolverlo y muestra un mensaje explicativo en cada caso. 
let numero = parseFloat(prompt("Ingresa un número:"));// Solicita al usuario un número y lo convierte a tipo numérico
if (numero > 0) {
  console.log("El número es positivo."); // Si el número es mayor que cero
} else if (numero < 0) {
  console.log("El número es negativo.");// Si el número es menor que cero
} else {
  console.log("El número es cero.");// Si el número es igual a cero
}