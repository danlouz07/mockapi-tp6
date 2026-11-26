document.addEventListener("DOMContentLoaded", () => {

    cargarPersonas();

    // Agregar
    document.querySelector("#btn-agregar").addEventListener("click", () => {
        document.querySelector("#form-agregar").style.display = "block";
    });

    document.querySelector(".btn-cerrar-formAgregar").addEventListener("click", () => {
        document.querySelector("#form-agregar").style.display = "none";
    });

    const formAgregar = document.querySelector("#form-agregar");
    formAgregar.addEventListener("submit", (event) => {
        event.preventDefault();
        agregarPersona({
            nombre: formAgregar.nombre.value,
            edad: Number(formAgregar.edad.value),
            dni: Number(formAgregar.dni.value)
        });
        formAgregar.reset();
        formAgregar.style.display = "none";
    });

    // Buscar
    const formBuscar = document.querySelector("#form-buscar");
    formBuscar.addEventListener("submit", (event) => {
        event.preventDefault();
        buscarPersonas(formBuscar.nombre.value, formBuscar.dni.value);
    });

    document.querySelector("#btn-filtros").addEventListener("click", () => {
        formBuscar.reset();
        cargarPersonas();
    });

    // Modificar
    document.querySelector(".btn-cerrar-formModif").addEventListener("click", () => {
        document.querySelector("#form-modificar").style.display = "none";
    });

    const formModificar = document.querySelector("#form-modificar");
    formModificar.addEventListener("submit", (event) => {
        event.preventDefault();
        modificarPersona(formModificar.idPersona.value, {
            nombre: formModificar.nombre.value,
            edad: Number(formModificar.edad.value)
        });
        formModificar.reset();
        formModificar.style.display = "none";
    });

});
