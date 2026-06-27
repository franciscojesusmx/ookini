const cupoCata = 8;
const inscritos = 5;

if (cupoCata > inscritos) {
    console.log("Hay cupos, abrir reserva");}
    else {
        console.log("Cata llena, ofrecer lista de espera");
    }

const tazasReservadasHoy = 47;
const maxTazasDia = 50;

if (tazasReservadasHoy >= maxTazasDia) {
    console.log("Cerrar sesiones del día");
}   else{
        console.log("Aún hay disponibilidad"); 
}

const tazasReservadasPersona = 1;
const maxTazasPersona = 2;

if (tazasReservadasPersona <= maxTazasPersona) {
    console.log("Puede reservar una taza más");
} else {
    console.log("No puede reservar más tazas");
}