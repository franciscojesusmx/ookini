function calcularPrecio(precioUnitario, cantidad){
    const total = precioUnitario * cantidad;
    return total
}

console.log(calcularPrecio(5, 2));

console.log(calcularPrecio(3, 4));

console.log(calcularPrecio(7, 1));

function puedeReservar(cantidad){
    if (cantidad <= 2){
        return true; 
    }   else {
        return false;
    }
}

if (puedeReservar(3)){
    console.log("Reserva confirmada");
}   else {
    console.log("Lo siento, máximo 2 tazas por persona");
}


//Ahora con dos parámetros
function puedeReservar(cantidad, tazasTotalesHoy) {
  return cantidad <= 2 && (tazasTotalesHoy + cantidad) <= 50;
}

console.log(puedeReservar(1, 47)); // Output: true
console.log(puedeReservar(2, 49)); // Output: false

