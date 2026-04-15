//edades turno mañana 5
//edades turno tarde 6
// edades turno noche 11

function calcProm(){
    let sumMorn = 0;
    let sumAfter = 0;
    let sumEven = 0;

    //calcular el turno de la mañana
    for (let i = 1; i <=5 ; i++){
        let edad = parseInt(prompt("Edad estudiante de la mañana " + i + ":"));
        sumMorn += edad;
    }

    //calcular el turno de la tarde
    for (let i = 1 ; i <= 6 ; i++){
        let edad = parseInt(prompt("Edad de estudiante de la tarde " + i + ":"));
        sumAfter += edad;
    }

    //calcular el turno de la noche
    for (let i = 1 ; i<= 11 ; i++){
        let edad = parseInt(prompt("Edad estudiante de la noche " + i + ":"));
        sumEven += edad;
    }

    let promMorn = sumMorn / 5;
    let promAfter = sumAfter / 6;
    let promEven = sumEven / 11;

    console.log("Promedio mañana: ", promMorn);
    console.log("Promedio tarde: ", promAfter);
    console.log("Promedio noche: ", promEven);

    if (promMorn > promAfter && promMorn > promEven){
        console.log("El turno de la mañana tiene mayor promedio");

    } else if (promAfter > promMorn && promAfter > promEven){
        console.log("El turno tarde tiene mayor promedio");
    } else {
        console.log("El turno noche tiene mayor promedio");
    }
}

calcProm();