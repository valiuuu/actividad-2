//Crear una función que en base a 2 números enteros que ingrese el usuario,
//calcular cual número es el mayor y devolverlo. 

function numMayor(num1, num2){
    if (num1>num2){
        return num1;
    } else {
        return num2;
    }
}

console.log(numMayor(78,10));