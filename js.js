// EJERCICIO 1
let mensaje = document.getElementById("mensaje");

mensaje.textContent = "Este es el texto modificado del ejercicio 1";


// EJERCICIO 2
mensaje.addEventListener("click", () => {
    if (window.getComputedStyle(mensaje).backgroundColor == "rgb(0, 128, 0)") { 

        mensaje.style.backgroundColor = "white";
        mensaje.style.color = "black"; 

    }else{
        
        mensaje.style.backgroundColor = "green";
        mensaje.style.color = "white";    
    
    }
});

// mensaje.addEventListener("click", () => {
//     mensaje.style.backgroundColor = "white";
//     mensaje.style.color = "black";    
// });


// EJERCICIO 3
let boton_agregar = document.getElementById("btnAgregar");
let lista = document.getElementById("lista");

boton_agregar.addEventListener("click", () => {
    let cant = lista.getElementsByTagName("li").length;

    let elemento = document.createElement("li");
    elemento.textContent = "Elemento " + (cant+1);
    lista.appendChild(
        elemento
    );
});


let boton_eliminar = document.getElementById("btnEliminar");

boton_eliminar.addEventListener("click", () =>{
    lista.removeChild(
        lista.lastElementChild
    );
});


// EJERCICIO 4 
let formulario = document.getElementById("formulario");
let nombre = document.getElementById("nombre"); 
let email = document.getElementById("email");
let boton_enviar = document.getElementById("enviar");


let listaResultados = document.getElementById("listaResultados");

boton_enviar.addEventListener("click", () =>{
    if (nombre.value == "" || email.value == ""){
        throw new Error("Alguno de los campos esta vacio");
    }

    let element = document.createElement("li");
    let element1 = document.createElement("li");
    element.textContent = nombre.value;
    element1.textContent = email.value;
    listaResultados.appendChild(element);
    listaResultados.appendChild(element1);


    nombre.value = "";
    email.value = "";
});


