
// usando Arrays para crear una lista de métodos para el café

const metodos = ["V60", "Kyoto drip", "sifón", "prensa francesa"];

for (const metodo of metodos)
    { console.log(metodo); }

console.log("fin del programa");

const reservas = [2, 1, 2, 1, 2];
let totalTazas = 0;
for (const cantidad of reservas)
	{ totalTazas = totalTazas + cantidad; } console.log(totalTazas);

// el total en este caso es 8
