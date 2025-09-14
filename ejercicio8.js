// Ejercicio 8: Encuentra los múltiplos de un número
// Consigna:
// Escribe un programa que le pida al usuario un número entero positivo y
// muestre todos los múltiplos de ese número entre 1 y 100. Utiliza un ciclo for
// para resolverlo.

let numero = parseInt(prompt("Ingresa un número entero positivo:"));
// Pedimos al usuario un número y lo convertimos a entero

if (isNaN(numero) || numero <= 0) {
  console.log("Por favor, ingresa un número entero positivo.");
}
else {
  console.log(`Múltiplos de ${numero} entre 1 y 100:`);

  for (let i = 1; i <= 100; i++) {// Ciclo for desde 1 hasta 100
    if (i % numero === 0) {// Verificamos si i es múltiplo del número ingresado
      console.log(i);// Imprimimos el múltiplo en la consola
    }
  }
}