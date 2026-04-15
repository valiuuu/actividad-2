//temperatura

function tempFah(cels){
    let fah = ((cels *9/5)+32);
    console.log("Fahrenheit:", fah);

    if (fah >= 14 && fah <= 32){
        console.log("Temperatura baja");
    }else if (fah >= 32 && fah <= 68){
            console.log("Temperatura adecuada");
        }else if (fah >=68 && fah <= 96){
            console.log("Temperatura alta");
        }else{
            console.log("Temperatura desconocida");
    }
}

tempFah(6);