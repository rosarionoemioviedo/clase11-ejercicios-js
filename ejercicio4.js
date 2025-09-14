// Ejercicio 4: ¿Es par o impar?
// Consigna:
// Los números pueden ser pares o impares. Escribe un programa que le pida al
// usuario un número y determine si es par o impar. Muestra un mensaje
// explicativo indicando qué significa cada caso.
let numero = parseInt(prompt("Ingresa un número:")); // Solicita al usuario un número y lo convierte a entero
if (isNaN(numero)) {
  console.log("Eso no parece un número válido.");// Verifica si la entrada es un número válido
} else if (numero % 2 === 0) {// Verifica si el número es par,dividendo entre 2 y viendo si el resto es 0
  console.log("El número es par: se puede dividir entre 2 sin resto.");
} else {// Si el número no es par, entonces es impar
  console.log("El número es impar: al dividir entre 2 queda un resto.");
}