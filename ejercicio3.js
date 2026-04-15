//Calcular el aumento del trabajador
//aginar nombre, salario, categoría, aumento

function aumentoSal(nombre, salario, categoria){
    let porcentaje;
    switch (categoria){
        case "A": 
            porcentaje = 0.15;
            break;
        
        case "B":
            porcentaje = 0.30;
            break;

        case "C":
            porcentaje = 0.10;
            break;
        
        case "D":
            porcentaje = 0.20;
            break;

        default:
            console.log("Categoría inválida.");
            break;
    }

    let aumento = salario * porcentaje;
    let salarioFinal = salario + aumento;


    console.log("Nombre: " + nombre);
    console.log("Salario: " + salario);
    console.log("Categoría: " + categoria);
    console.log("Aumento: " + aumento);
    console.log("Salario Final: " + salarioFinal)

}

aumentoSal("Valerie", 700, "B")