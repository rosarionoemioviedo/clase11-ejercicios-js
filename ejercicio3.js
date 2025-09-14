// Ejercicio 3: ¿Sabes contar?
// Consigna:
// Crea un programa que le pida al usuario un número positivo. El programa
// deberá contar desde el 1 hasta ese número e imprimir cada valor en la consola.
// Usa un ciclo for para realizar la tarea.
let numero = parseInt(prompt("Ingresa un número positivo:")); // Solicita al usuario un número y lo convierte a entero
if (numero > 0) { // Verifica que el número sea positivo
  for (let i = 1; i <= numero; i++) {// Ciclo for desde 1 hasta el número ingresado
    console.log(i);// Imprime el valor actual de i en la consola
  }
} else {// Si el número no es positivo, muestra un mensaje de error
  console.log("Por favor, ingresa un número positivo mayor que cero.");// Mensaje de error
}