//Declaracion de variables y constantes

let Nombre= "Nahuel";
console.log(Nombre);

let Apellido= "Lopez";
console.log(Apellido);

let Edad= 25;
console.log(Edad);

let localidad= "Moron";
console.log(localidad);

let Provincia= "Buenos Aires";
console.log(Provincia)

const dni= 42775933;
console.log(dni);

const nacimiento= 2000;
console.log(nacimiento);

let usuarios= [];
usuarios.push({})



if (Edad>12){

console.log("Edad suficiente");                        // condicionales
}
else{
    console.log("Menor de la edad requerida");
}


const usuario= "Nahue15";
let usuarioingresado = prompt("Ingrese nombre de usuario:");

while(usuarioingresado != usuario){                                   //ciclos de iteracion while
   usuarioingresado = prompt("Ingrese nombre de usuario:");    
}


const contraseña= "Chevrolet15#";
let contraseñaingresada= prompt("Ingrese su contraseña:");

while (contraseñaingresada != contraseña){
    contraseñaingresada= prompt("Ingrese su contraseña:");
}

function bienvenida(cliente) {
    alert("Bienvenido " + cliente + " !");              // funcion de bienvenida a la pagina
}

bienvenida("Nahuel");          // invocando la funcion

let productos = ["mate torpedo", "mate imperial", "mate de algarrobo", "mate de plastico", "mates personalizados", "bombillas clasicas", "combos", "yerbas"] ;  //Array que contiene los productos principales del emprendimiento
let listaproductos = productos.join('-');   
console.log(listaproductos);  // lista de productos

