const listaCarrito = document.getElementById("lista-carrito");
const totalSpan = document.getElementById("total");


let carrito = JSON.parse(localStorage.getItem("carrito")) || [];


function agregarAlCarrito(producto) {
const existe = carrito.find(p => p.id === producto.id);


if (existe) {
existe.cantidad++;
} else {
carrito.push({ ...producto, cantidad: 1 });
}


guardarCarrito();
renderCarrito();
}


function eliminarProducto(id) {
carrito = carrito.filter(p => p.id !== id);
guardarCarrito();
renderCarrito();
}


function renderCarrito() {
listaCarrito.innerHTML = "";
let total = 0;


carrito.forEach(p => {
total += p.price * p.cantidad;
const li = document.createElement("li");
li.innerHTML = `${p.title} (x${p.cantidad}) - $${(p.price * p.cantidad).toFixed(2)}
<button onclick="eliminarProducto(${p.id})">X</button>`;
listaCarrito.appendChild(li);
});


totalSpan.textContent = total.toFixed(2);
}


function guardarCarrito() {
localStorage.setItem("carrito", JSON.stringify(carrito));
}


renderCarrito();