// Funciones recurcibas

/*let numero = parseInt(prompt("Ingresa un número: "));

let resultado = 1;
let procedimiento = ""; 

for (let i = numero; i >= 1; i--) {
  resultado *= i;
  procedimiento += (i !== 1) ? i + " x " : i; 
}

document.writeln(numero,  " = ", procedimiento, " = ", resultado);
*/

//--------------------------------------------------------------

/*function tabla(num, i = 1) {
  if (i > 10) {
    return;
  }
  document.writeln(num + " x ", i, " = ", (num * i), "<br>");

  tabla(num, i + 1);
}
let numero = parseInt(prompt("Ingresa un número: "));
tabla(numero);
*/

//--------------------------------------------------------------
//--------------------------------------------------------------


// Funciones predefinidas

/*let decimal = parseFloat(prompt('INGRESA UN NUMERO DECIMAL...'));
decimal = Math.ceil(decimal);
document.writeln(decimal);
*/

//--------------------------------------------------------------

/*let alea = Math.floor(Math.random() * 10) + 1;
document.writeln(alea);
*/

//--------------------------------------------------------------
//--------------------------------------------------------------


// Funciones basicas con arreglos

/*let utiles = ['LIBRO', 'BORRADOR', 'LAPIZ', 'CARTUCHERA', 'SACAPUNTAS',];

document.writeln(utiles);
utiles.unshift('MALETA'); // Agregar elemento al inicio
document.writeln('<br>');
document.writeln('<br>');
document.writeln(utiles);

utiles.push('COLORES'); // Agregar elemento al final
document.writeln('<br>');
document.writeln('<br>');
document.writeln(utiles);

utiles.shift('MALETA'); // Eliminar elemento al inicio
document.writeln('<br>');
document.writeln('<br>');
document.writeln(utiles);

utiles.pop('MALETA'); // Eliminar elemento al final
document.writeln('<br>');
document.writeln('<br>');
document.writeln(utiles);
*/

// Mas funciones basicas con arreglos

let numeros = [1, 2, 3, 4, 5];
document.writeln(numeros);
document.writeln('<br>');
document.writeln('<br>');
numeros [0] = 55
document.writeln(numeros);






