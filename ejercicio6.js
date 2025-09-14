// Ejercicio 6: La tabla de multiplicar
// Consigna:
// Crea un programa que le pida al usuario un número y luego imprima su tabla de
// multiplicar desde el 1 hasta el 10. Usa un ciclo for.
let numero = parseInt(prompt("Ingresa un número para ver su tabla de multiplicar:"));
// Solicitamos al usuario un número y lo convertimos a entero

if (isNaN(numero)) {
  // Verificamos si lo ingresado no es un número
  console.log("Eso no parece un número válido.");
} else {
  // Si el número es válido, mostramos la tabla de multiplicar
  console.log(`Tabla de multiplicar del ${numero}:`);
  
  for (let i = 1; i <= 10; i++) {// Ciclo for desde 1 hasta 10
    let resultado = numero * i;// Calculamos el resultado de la multiplicación
    console.log(`${numero} x ${i} = ${resultado}`);// Imprimimos la multiplicación en formato legible
  }
}
