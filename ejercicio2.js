// Ejercicio 2: Semáforo inteligente
// Consigna:
// Vamos a programar un semáforo. Escribe un programa que le pida al usuario
// ingresar un color del semáforo: rojo, amarillo o verde. Dependiendo del color
// ingresado, el programa debe imprimir un mensaje con la acción
// correspondiente:
// • Rojo: "Alto, no puedes avanzar."
// • Amarillo: "Precaución, prepárate para avanzar."
// • Verde: "Avanza con seguridad."
// Si el usuario ingresa un color inválido, el programa debe mostrar un
// mensaje: "Color no reconocido, ingresa rojo, amarillo o verde."
// Utiliza un switch para resolver este ejercicio.
let color = prompt("Ingresa un color del semáforo (rojo, amarillo o verde):").toLowerCase();
 // Solicita al usuario un color y lo convierte a minúsculas
 switch (color) {
  case "rojo":// Evalúa si el color es rojo
    console.log("Alto, no puedes avanzar.");// Si el color es rojo
    break;
  case "amarillo":
    console.log("Precaución, prepárate para avanzar.");// Si el color es amarillo
    break;//break necesario para evitar que siga evaluando
  case "verde":
    console.log("Avanza con seguridad.");// Si el color es verde
    break;
  default:// Si el color no coincide con ninguno de los casos anteriores
    console.log("Color no reconocido, ingresa rojo, amarillo o verde.");// Si el color no es válido
}