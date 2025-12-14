const modal = document.getElementById("modal");
const cerrar = document.getElementById("cerrar");
const btnAgregar = document.getElementById("btn-agregar");


let productoSeleccionado = null;


function abrirModal(producto) {
productoSeleccionado = producto;
document.getElementById("modal-titulo").textContent = producto.title;
document.getElementById("modal-img").src = producto.image;
document.getElementById("modal-desc").textContent = producto.description;
document.getElementById("modal-precio").textContent = producto.price;
modal.style.display = "block";
}


cerrar.onclick = () => modal.style.display = "none";


btnAgregar.onclick = () => {
agregarAlCarrito(productoSeleccionado);
modal.style.display = "none";
};