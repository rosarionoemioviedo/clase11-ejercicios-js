// Ejercicio 7: Calculadora simple
// Consigna:
// Crea un programa que le pida al usuario dos números y una operación
// matemática a realizar: suma, resta, multiplicación o división. Según la operación
// ingresada, el programa deberá calcular y mostrar el resultado. Si el usuario
// ingresa una operación inválida, el programa debe mostrar un mensaje de error.
// Usa switch para resolverlo

let num1 = parseFloat(prompt("Ingresa el primer número:"));
// Pedimos el primer número y lo convertimos a decimal

let num2 = parseFloat(prompt("Ingresa el segundo número:"));
// Pedimos el segundo número y lo convertimos a decimal

let operacion = prompt("Ingresa la operación (suma, resta, multiplicación, división):").toLowerCase();
// Pedimos la operación y la convertimos a minúsculas para evitar errores por mayúsculas

if (isNaN(num1) || isNaN(num2)) {// Verificamos si alguno de los valores no es un número
  console.log("Uno o ambos valores no son números válidos.");
} else {
  switch (operacion) {
    case "suma":// Evalúa si la operación es suma
      console.log(`Resultado: ${num1 + num2}`);// Imprimimos el resultado de la suma
      break;//break necesario para evitar que siga evaluando
    case "resta":// Evalúa si la operación es resta
      console.log(`Resultado: ${num1 - num2}`);// Imprimimos el resultado de la resta
      break;
    case "multiplicación":
      console.log(`Resultado: ${num1 * num2}`);// Imprimimos el resultado de la multiplicación
      break;
    case "división":
      if (num2 !== 0) {
        console.log(`Resultado: ${num1 / num2}`);// Imprimimos el resultado de la división
      } else {
        console.log("Error: no se puede dividir por cero.");
      }
      break;
    default:// Si la operación no coincide con ninguno de los casos anteriores
      console.log("Operación inválida. Usa suma, resta, multiplicación o división.");
  }
}