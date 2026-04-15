//Crear una función que determine la nota final de un alumno


function calcFinal(nombre, carnet, examen, tareas, asistencia, investigacion){
    let notaFinal = (examen * 0.20) + (tareas * 0.40) + (asistencia * 0.10) + (investigacion * 0.30);

    console.log("Nombre: " + nombre);
    console.log("Carnet: " + carnet);
    console.log("Nota Final: " + notaFinal);
}

calcFinal("Valerie", "123456", 55, 100, 100, 85);