// Ejercicio 5: Encuentra los números pares entre dos valores
// Consigna:
// Escribe un programa que le pida al usuario dos números enteros (inicio y fin). El
// programa debe mostrar todos los números pares que se encuentran entre esos
// dos valores, incluyendo los límites si son pares. Utiliza un ciclo for para recorrer
// los números entre el inicio y el fin. Si el número inicial es mayor que el final, el
// programa debe mostrar un mensaje indicando que los valores son inválidos.
let inicio = parseInt(prompt("Ingresa el número inicial:"));// Solicita al usuario un número inicial y lo convierte a entero
let fin = parseInt(prompt("Ingresa el número final:"));// Solicita al usuario un número final y lo convierte a entero

if (inicio > fin) {// Verifica si el número inicial es mayor que el final
    console.log("Los valores son inválidos. El número inicial debe ser menor o igual al número final.");// Mensaje de error si los valores son inválidos
} else { // Si los valores son válidos, recorre los números entre inicio y fin
  console.log(`Números pares entre ${inicio} y ${fin}:`);// Muestra un mensaje indicando los números pares entre los dos valores
  for (let i = inicio; i <= fin; i++) {// Ciclo for desde el número inicial hasta el número final
    if (i % 2 === 0) {// Verifica si el número actual es par
      console.log(i);// Imprime el número par en la consola
    }
  }
}