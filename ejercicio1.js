//Crear una función que en base a la edad que ingreso el usuario devolver un
//mensaje si la persona es mayor de edad o no. Utilizar para la condición el operador ternario.

function determinarEdad(edad){
    return edad >= 18
    ? "Esta persona es mayor de edad."
    : "Esta persona es menor de edad";
}

console.log(determinarEdad(23));
