//1 get general

const lista = document.querySelector('#lista');

fetch('https://6a7a48a68c69b3eb4a172310.mockapi.io//personas')
    .then(respuesta => respuesta.json())
    .then(personas => {
        personas.forEach(persona => {
            lista.innerHTML += `
                <div class="caja">
                    <h3>${persona.name}</h3>
                    <p>${persona.direccion}</p>
                    <img src="${persona.avatar}" alt="" width="100">
                    <hr>
                </div>`;
        });
    })
    .catch(error => {
        lista.innerHTML = 'No se pudieron cargar las personas';
        console.log(error);
    });

// 2. get po id

/*const lista = document.querySelector('#lista');
const id = 7;

fetch(`https://6a7a48a68c69b3eb4a172310.mockapi.io//personas/${id}`)
    .then(respuesta => respuesta.json())
    .then(persona => {
        lista.innerHTML = `
            <div class="caja">
                <h3>${persona.name}</h3>
                <p>${persona.direccion}</p>
                <img src="${persona.avatar}" alt="" width="100">
                <hr>
            </div>`;
    })
    .catch(error => {
        lista.innerHTML = 'No se pudo cargar la persona';
        console.log(error);
    }); */


    //3 create nuevo registro

 /*   const newpersona = {
    "name": "ivan",
    "avatar": "https://avatars.githubusercontent.com/u/94405423",
    "direccion": "mi casa",
    };

fetch('https://6a7a48a68c69b3eb4a172310.mockapi.io//personas', {
	method: 'POST',
	headers: {'content-type':'application/json'},
	body: JSON.stringify(newpersona)
}).then(res => {
	if (res.ok) {
	return res.json();
	}
}).then(p=> {
	console.log(p);

}).catch(error => {
  // handle error
}) */

// 4 modificar

/* const personaEditada = {
	"name": "ivan 2",
	"avatar": "https://avatars.githubusercontent.com/u/94405423",
	"direccion": "mi casa nueva",
};

const id2 = 1;

fetch(`https://6a7a48a68c69b3eb4a172310.mockapi.io/personas/${id2}`, {
	method: 'PUT',
	headers: {'content-type':'application/json'},
	body: JSON.stringify(personaEditada)
}).then(res => res.json())
	.then(p => {
		console.log('modificado:', p);
	})
	.catch(error => {
		console.log(error);
	}); */

    // 5 eliminar
/*
    const id3 = 15;

    fetch(`https://6a7a48a68c69b3eb4a172310.mockapi.io//personas/${id3}`,  {
    method: 'DELETE',
}).then(res => {
    if (res.ok) {
        return res.json();
    }
}).then(task => {
  // Do something with deleted task
}).catch(error => {
  // handle error
})
*/
// 6 filtros

const url = new URL('https://6a7a48a68c69b3eb4a172310.mockapi.io//personas');
url.searchParams.append('name' , 'john');

fetch(url, {
    method: 'GET',
    headers: {'content-type':'application/json'},
}).then(res => {
    if (res.ok) {
        return res.json();
    }
  // handle error
}).then(personas => {
        personas.forEach(persona => {
            lista.innerHTML += `
                <div class="caja">
                    <h3>${persona.name}</h3>
                    <p>${persona.direccion}</p>
                    <img src="${persona.avatar}" alt="" width="100">
                    <hr>
                </div>`;
        });
    }).catch(error => {
  // handle error
})