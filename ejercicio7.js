//cargar valores enteros por teclado

function validAr(){
    let negativos = 0;
    let positivos = 0;
    let multiplos15 = 0;
    let sumPar = 0;

    for(let i=0; i <10; i++){
        let num = parseInt(prompt("Ingrese el número " + i + ":" ));

        if (isNaN(num)){
            console.log("Valor inválido, intenta nuevamente.");
            i--;
            continue;
        }

        if (num > 0){
            positivos++;
        } else if (num < 0){
            negativos++;
        }

        if (num % 15 === 0){
           multiplos15++;
        }

        if (num % 2 === 0){
            sumPar += num;
        }
    }

    console.log("Cantidad de negativos:", negativos);
    console.log("Cantidad de positivos:", positivos);
    console.log("Múltiplos de 15:", multiplos15);
    console.log("Suma de pares:", sumPar);
}

validAr();