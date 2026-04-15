//descuento de viajes turísticos

function promoTravel(ciudad, destino){
    let descuento;
    switch(ciudad + " - " + destino){
        case"Palma - La costa del Sol":
                descuento = "5";
        break;

        case"Palma - Panchimalco":
            descuento = "10";
        break;

        case"Palma - Puerto el Triunfo":
                descuento = "15";
        break;

        default:
            console.log("Ingrese un destino válido.");
        break;
    }

    console.log(ciudad + " - " + destino);
    console.log("Descuento: ", descuento + "%");

}

promoTravel("Palma", "Puerto el Triunfo");
