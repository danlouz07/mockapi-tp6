const API_URL = 'https://6a7a48a68c69b3eb4a172310.mockapi.io/personas';

// muestra las personas en pantalla
function mostrarPersonas(personas) {
    const cont = document.querySelector("#listadoPersonas");
    cont.innerHTML = "";

    personas.forEach(p => {
        cont.innerHTML += `
            <div class="persona">
                <div class="info">
                    <p>Nombre: ${p.nombre}</p>
                    <p>Edad: ${p.edad}</p>
                    <p>Dni: ${p.dni}</p>
                </div>
                <div class="botones">
                    <button onclick="cargarFormModificar('${p.id}')">Modificar</button>
                    <button onclick="eliminarPersona('${p.id}')">Eliminar</button>
                </div>
            </div>
        `;
    });
}

// traer todas
function cargarPersonas() {
    fetch(API_URL)
        .then(res => res.json())
        .then(personas => mostrarPersonas(personas))
        .catch(error => {
            mostrarMensaje("No se pudieron cargar las personas");
            console.log(error);
        });
}

// traer una y llenar el formulario
function cargarFormModificar(id) {
    fetch(`${API_URL}/${id}`)
        .then(res => res.json())
        .then(persona => {
            const form = document.querySelector("#form-modificar");
            form.querySelector("h3").textContent = `Modificar datos persona DNI ${persona.dni}`;
            form.idPersona.value = persona.id;
            form.nombre.value = persona.nombre;
            form.edad.value = persona.edad;
            form.style.display = "block";
        })
        .catch(error => {
            mostrarMensaje("No se pudo cargar la persona");
            console.log(error);
        });
}

// agregar
function agregarPersona(nuevaPersona) {
    fetch(API_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(nuevaPersona)
    })
        .then(res => res.json())
        .then(() => {
            mostrarMensaje("Persona agregada");
            cargarPersonas();
        })
        .catch(error => {
            mostrarMensaje("No se pudo agregar la persona");
            console.log(error);
        });
}

// modificar
function modificarPersona(id, personaEditada) {
    fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(personaEditada)
    })
        .then(res => res.json())
        .then(() => {
            mostrarMensaje("Persona modificada");
            cargarPersonas();
        })
        .catch(error => {
            mostrarMensaje("No se pudo modificar la persona");
            console.log(error);
        });
}

// eliminar
function eliminarPersona(id) {
     if(confirm("¿Estás seguro de eliminar esta persona?")) {
    fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    })
        .then(res => res.json())
        .then(() => {
            mostrarMensaje("Persona eliminada");
            cargarPersonas();
        })
        .catch(error => {
            mostrarMensaje("No se pudo eliminar la persona");
            console.log(error);
        });
    }
}

// buscar con filtros
function buscarPersonas(nombre, dni) {
    const url = new URL(API_URL);
    if (nombre) url.searchParams.append('nombre', nombre);
    if (dni) url.searchParams.append('dni', dni);

    fetch(url)
        .then(res => res.ok ? res.json() : [])
        .then(personas => mostrarPersonas(personas))
        .catch(error => {
            mostrarMensaje("No se pudo realizar la busqueda");
            console.log(error);
        });
}
