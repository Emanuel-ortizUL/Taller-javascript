
let titulo = document.getElementById("titulo");
titulo.textContent = "Hola desde JS";

let parrafo = document.getElementById("parrafo");
parrafo.style.color = "red";
parrafo.style.fontSize = "20px";

let button = document.getElementById("miBoton");
button.addEventListener("click", () => {
	alert("¡Botón presionado!");
}); 

let btnSaludar = document.getElementById("btnSaludar");
let inputNombre = document.getElementById("nombre");
let h2Saludar = document.getElementById("saludar");

btnSaludar.addEventListener("click", () => {
	nombre = inputNombre.value;
	h2Saludar.textContent = "Hola " + nombre + "!";
	h2Saludar.style.color = "blue"
});

let parrafoContar = document.getElementById("parrafoContar");
let btnContar = document.getElementById("btnContar");
let contadorClick = 0 ;

btnContar.addEventListener("click", () => {
	contadorClick++
	parrafoContar.textContent = "Click:" + contadorClick;
});




let btnLista = document.getElementById("btnLista");
btnLista.addEventListener("click", () => {

	const input = document.getElementById("elemento")
	const lista = document.getElementById("lista")
	const li = document.createElement("li");
	li.textContent = input.value;
	lista.appendChild(li);
	
});
let imagenActual = 1;
function cambiarImagen() {
	const img = document.getElementById("MiImagen");
    if (imagenActual === 1){
	   img.src = "descarga2.JPG"
	   imagenActual = 2;
	} else {
		img.src = "descarga1.JPG"
		imagenActual = 1;
	}
}


function cambiarColor(color){
	document.getElementById("circulo").style.background = color;

}


