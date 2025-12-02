import { validarEntrada } from './validacion.js';
import { 
    cargarTareas, 
    guardarTareas, 
    agregarTarea, 
    mostrarTareas, 
    buscarTarea, 
    modificarTarea, 
    eliminarTarea 
} from './funciones.js';

async function main() {
    await cargarTareas();

    let continuar = true;
    while (continuar) {
        console.log("\n~~~~Gestor de Tareas~~~~");
        console.log("1. Agregar tarea");
        console.log("2. Mostrar tareas");
        console.log("3. Buscar tarea por titulo");
        console.log("4. Modificar tarea");
        console.log("5. Eliminar tarea");
        console.log("6. Salir (y Guardar)");
        
        const opcion = validarEntrada("♦Seleccione una opcion: "); 

        try {
            switch (opcion) {
                case "1":
                    await agregarTarea(); 
                    break;
                case "2":
                    await mostrarTareas();
                    break;
                case "3":
                    await buscarTarea();
                    break;
                case "4":
                    await modificarTarea();
                    break;
                case "5":
                    await eliminarTarea();
                    break;
                case "6":
                    await guardarTareas(); 
                    continuar = false;
                    console.log("~~~~Gracias por usar el gestor de tareas~~~~");
                    break;
                default:
                    console.log("~~~~Ingrese un valor Valido~~~~");
                    break;
            }
        } catch (error) {
            console.error("Ocurrio un error durante la operacion:", error.message);
        }
    }
}

main();