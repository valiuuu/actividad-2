//Realizar una función para una tienda de coches

function calcCar(){
    let type = document.getElementById("carro").value;
    let descuento;
    switch (type){
        case "FORD FIESTA":
            descuento = 0.05;
        break;

        case "FORD FOCUS":
            descuento = 0.10;
        break;

        case "FORD ESCAPE":
            descuento = 0.20;
        break;

        default:
            document.getElementById("resultado").innerHTML = "Tipo no encontrado";
        return; 
    }

    document.getElementById("resultado").innerHTML = "Coche seleccionado: " + type + "<br>" + "Descuento: " + (descuento*100) + "%";

}