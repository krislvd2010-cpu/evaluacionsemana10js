/* 1 Crea un programa que solicite al usuario 2 números entre 1 y 50. Posteriormente mostrar en consola los números del 1 hasta el 50, pero añadir el mensaje “¡Lotería!” solo al mostrar los números indicados por el usuario.
Función para pedir un número válido entre 1 y 50

function pedirNumero(mensaje) {
  let num;
  do {
    let entrada = prompt(mensaje);

    // Verificar si la entrada contiene solo dígitos
    if (!/^\d+$/.test(entrada)) {
      alert("Solo se permiten números (sin letras ni símbolos).");
      continue; // vuelve al inicio del ciclo
    }

    num = parseInt(entrada);

    // Validar el rango permitido
    if (num < 1 || num > 50) {
      alert("El número debe estar entre 1 y 50.");
    }
  } while (isNaN(num) || num < 1 || num > 50);

  return num;
}

// Pedir los dos números con validación
let num1 = pedirNumero("Ingresa el primer número (entre 1 y 50):");
let num2 = pedirNumero("Ingresa el segundo número (entre 1 y 50):");

// Mostrar los números del 1 al 50
for (let i = 1; i <= 50; i++) {
  if (i === num1 || i === num2) {
    console.log("¡Lotería!");
  } else {
    console.log(i);
  }
}*/


/* 2. Escriba un programa de JavaScript que itera enteros del 1 al 100. Pero para múltiplos de tres, imprima "Fizz" en lugar del número y para múltiplos de cinco imprima "Buzz". Para números múltiplos de tres y cinco, imprima "FizzBuzz".
Salida de muestra

Programa FizzBuzz del 1 al 100
for (let i=1;i <=100;i++){
  // multiplo de 3 y 5
  if (i%3===0 && i%5===0){
    console.log("FizzBuzz");
     }
 // multiplo de 3
  else if (i%3===0){
    console.log("Fizz");
    }
// multiplo de 5
  else if (i%5===0){
    console.log("Buzz")
  }
//si no es multiplo de ninguno
  else {
    console.log(i);
  }
}
*/

/*3. Invertir un arreglo usando el bucle for

// Arreglo original
let arreglo = [5, 1, 8, 6, 3];

 Arreglo nuevo (vacio al incio) 
let arregloNuevo = [];

//recorremos el arreglo del incio al final hacia el principio

for (let i=arreglo.length-1 ; i>=0 ; i--){
  arregloNuevo.push(arreglo[i]);
}

// Mostramos los resultados
console.log("Arreglo original:", arreglo);
console.log("Arreglo invertido:", arregloNuevo);
*/

/*4 Encuentra el número mayor de un arreglo.
// Arreglo
let arreglo = [4, 5, 1, 8, 3];
// Suponemos que el primer elemento es el mayor inicialmente
let mayor = arreglo[0];
// recorremos el arreglo desde el segundo elemento
for (let i=1; i<arreglo.length; i++){
  if (arreglo[i]>mayor){
    mayor=arreglo[i];
  }
}
//Mostramos resultados
console.log("El número mayor es:", mayor);*/

/*
//5. Encuentra todos los números pares de un arreglo y crear un arreglo nuevo con ellos.
// Arreglo
let arreglo = [3, 4, 5, 12, 6, 1, 13];
//arreglo nuevo pares
let arregloNuevopares=[];
//recorremos el arreglo de inicio a fin
for (let i=0; i<=arreglo.length; i++){
 if (arreglo[i]%2===0){
    arregloNuevopares.push(arreglo[i])
 }
}
// Mostramos los resultados
console.log("Arreglo original:", arreglo);
console.log("Arreglo invertido:", arregloNuevopares);*/

/*
//6. Escriba un programa en JavaScript para mostrar el nombre del libro y el nombre del autor de los libros que tengan el estado de lectura “true”.
//arreglo
const libreria= [{author: 'Bill Gates',title: 'The Road Ahead',readingStatus: true},
 {author: 'Steve Jobs',title: 'Walter Isaacson',readingStatus: true},
 {author: 'Suzanne Collins',title: 'Mockingjay: The Final Book of The Hunger Games',readingStatus: false},
];
//recorremos el arreglo de inicio a fin
for (let i=0; i<libreria.length;i++){
  //si es estado true
if (libreria[i].readingStatus===true){
  console.log("Libro:", libreria[i].title);
    console.log("Autor:", libreria[i].author);
    console.log("------------------------");
}
}*/

/*
//7. Crea un programa que pida al usuario el diámetro de una rueda y su grosor (en metros)

// Programa que determina el tipo de rueda y valida el grosor recomendado

// Función para pedir un número válido (positivo y con solo un punto decimal)
function pedirNumero(mensaje) {
    let valor;
    const regex = /^\d*\.?\d+$/; // Solo números con un punto decimal permitido

    do {
        valor = prompt(mensaje);

        if (valor === null) return null; // Si el usuario cancela
        valor = valor.trim(); // Quitar espacios en blanco

        if (!regex.test(valor)) {
            alert("❌ Ingrese solo números positivos (use punto decimal si es necesario, ej: 1.2).");
        } else if (parseFloat(valor) < 0) {
            alert("❌ No se permiten números negativos.");
        } else {
            return parseFloat(valor);
        }
    } while (true);
}

// Pedir datos al usuario
let diametro = pedirNumero("Ingrese el diámetro de la rueda (en metros):");
let grosor = pedirNumero("Ingrese el grosor de la rueda (en metros):");

// Si el usuario no cancela
if (diametro !== null && grosor !== null) {

    // Evaluar tipo de rueda según diámetro
    if (diametro > 1.4) {
        console.log("La rueda es para un vehículo grande.");
    } else if (diametro > 0.8 && diametro <= 1.4) {
        console.log("La rueda es para un vehículo mediano.");
    } else {
        console.log("La rueda es para un vehículo pequeño.");
    }

    // Evaluar grosor recomendado
    if ((diametro > 1.4 && grosor < 0.4) ||
        (diametro > 0.8 && diametro <= 1.4 && grosor < 0.25)) {
        console.log("Su grosor es inferior al recomendado.");
    }
}
*/

/*8. Escribe un programa que responda a un usuario que quiere comprar un helado en una conocida marca de comida rápida, cuánto le costará en función del topping que elija.

// Precio base del helado
const precioBase = 50;

// Pedimos al usuario qué topping quiere tolowercase convierte en minusculas el texto
let topping = prompt("¿Qué topping deseas? (oreo, kitkat, brownie o ninguno)").toLowerCase();

// Variable para el precio total
let precioTotal;

// Verificamos el topping elegido
if (topping === "oreo") {
  precioTotal = precioBase + 10;
  console.log("Has elegido topping de Oreo.");
} 
else if (topping === "kitkat") {
  precioTotal = precioBase + 15;
  console.log("Has elegido topping de KitKat.");
} 
else if (topping === "brownie") {
  precioTotal = precioBase + 20;
  console.log("Has elegido topping de Brownie.");
} 
else if (topping === "ninguno" || topping === "") {
  precioTotal = precioBase;
  console.log("Has elegido helado sin topping.");
} 
else {
  // Si el topping no existe
  console.log("No tenemos este topping, lo sentimos.");
  precioTotal = precioBase;
}

// Mostramos el precio final
console.log("El helado cuesta " + precioTotal + " MXN.");*/

/*
//9. Un conocido portal de educación en tecnología está ofreciendo programas para aprender a desarrollar aplicaciones. Escribe un programa que le indique a la persona interesada cuánto deberá pagar mensualmente de acuerdo a la opción elegida.

function pedirMensaje(mensaje) {
  let entrada = "";

  do {
    entrada = prompt(mensaje)?.toLowerCase().trim();

    // Validar que no esté vacío
    if (!entrada) {
      alert("No puedes dejar el campo vacío. Intenta de nuevo.");
      continue;
    }

    // Validar que sea uno de los tres programas válidos
    if (entrada !== "course" && entrada !== "carrera" && entrada !== "master") {
      alert("Programa no válido. Debes elegir: Course, Carrera o Master.");
      entrada = ""; // reinicia para volver a pedir
    }

  } while (entrada === "");

  return entrada; // devuelve el valor válido
}

let programa = pedirMensaje("¿Qué programa elegirás? (Course, Carrera, Master)");
let beca = prompt("¿Cuentas con alguna beca? (Facebook, Google, Jesua o ninguna)")?.toLowerCase().trim();


let precioTotal;
let precioCiclo;

if (programa === "course") {
  precioTotal = 4999;
  console.log("Has elegido el programa Course.");
    if (beca==="facebook"){
    console.log("Tienes la beca Facebook.");
    precioTotal = 4999 - (precioTotal*0.20);
    }
    else if (beca==="google"){
    console.log("Tienes la beca Google.");
    precioTotal = 4999 - (precioTotal*0.15);
   }
    else if (beca==="jesua"){
    console.log("Tienes la beca Jesua.");
    precioTotal = 4999 - (precioTotal*0.50);
    }
    else if (beca===" " || beca===""){
    console.log("No tienes descuento");
    }
   precioCiclo= precioTotal*2;
} 
else if (programa === "carrera") {
  precioTotal = 3999;
  console.log("Has elegido el programa Carrera.");
    if (beca==="facebook"){
    console.log("Tienes la beca Facebook.");
    precioTotal = 3999 - (precioTotal*0.20);
    }
    else if (beca==="google"){
    console.log("Tienes la beca Google.");
    precioTotal = 3999 - (precioTotal*0.15);
    }
    else if (beca==="jesua"){
    console.log("Tienes la beca Jesua.");
    precioTotal = 3999 - (precioTotal*0.50);
    }
    else if (beca===" " || beca===""){
    console.log("No tienes descuento");
    }
    precioCiclo= precioTotal*6;
} 
else if (programa === "master") {
    precioTotal = 2999;
    console.log("Has elegido el programa Master.");
    if (beca==="facebook"){
    console.log("Tienes la beca Facebook.");
    precioTotal = 2999 - (precioTotal*0.20);
    }
    else if (beca==="google"){
    console.log("Tienes la beca Google.");
    precioTotal = 2999 - (precioTotal*0.15);
    }
    else if (beca==="jesua"){
    console.log("Tienes la beca Jesua.");
    precioTotal = 2999 - (precioTotal*0.50);
    }
    else if (beca===" " || beca===""){
    console.log("No tienes descuento");
    }
    precioCiclo= precioTotal*12;
} 
else if (programa === "ninguno" || programa === "") {

  console.log("No haz elegido un programa, elige nuevamente.");
} 

// Mostramos el precio final
console.log("La mensualidad es " + Math.round(precioTotal) + " MXN.");
console.log("El precio total del programa es:"+ Math.round(precioCiclo));
*/

// Programa para calcular el total a pagar según distancia y litros consumidos


/*
//10

// Función para pedir un tipo de vehículo válido
function pedirVehiculo() {
  let vehiculo = "";

  do {
    vehiculo = prompt("Ingresa el tipo de vehículo (coche, moto o autobús):")?.toLowerCase().trim();

    if (!vehiculo) {
      alert("El campo no puede quedar vacío. Intenta de nuevo.");
      continue;
    }

    if (vehiculo !== "coche" && vehiculo !== "moto" && vehiculo !== "autobús" && vehiculo !== "autobus") {
      alert("Tipo de vehículo no válido. Debe ser coche, moto o autobús.");
      vehiculo = "";
    }

  } while (vehiculo === "");

  return vehiculo;
}

// Función para pedir un número válido (kilómetros o litros)
function pedirNumero(mensaje) {
  let valor;
  do {
    valor = parseFloat(prompt(mensaje));

    if (isNaN(valor) || valor < 0) {
      alert("Por favor ingresa un número válido y mayor o igual a 0.");
      valor = null;
    }
  } while (valor === null);

  return valor;
}

// Pedir datos al usuario
let vehiculo = pedirVehiculo();
let kms = pedirNumero("¿Cuántos kilómetros recorrió?");
let litros = pedirNumero("¿Cuántos litros consumió?");

let precioKm = 0;

// Asignar precio por tipo de vehículo
if (vehiculo === "coche") {
  precioKm = 0.20;
} else if (vehiculo === "moto") {
  precioKm = 0.10;
} else if (vehiculo === "autobús" || vehiculo === "autobus") {
  precioKm = 0.50;
}

// Calcular costo base
let total = precioKm * kms;

// Calcular cargo extra según litros
let extra = (litros <= 100) ? 5 : 10;

// Calcular total final
total += extra;

// Mostrar resultado
console.log("Vehículo: " + vehiculo);
console.log("Kilómetros recorridos: " + kms);
console.log("Litros consumidos: " + litros);
console.log("Precio por km: $" + precioKm);
console.log("Cargo extra por litros: $" + extra);
console.log("💰 Total a pagar: $" + total.toFixed(2));
*/


