const productosDiv = document.getElementById("productos");


async function iniciar() {
const productos = await obtenerProductos();


productos.forEach(p => {
const card = document.createElement("div");
card.className = "card";
card.innerHTML = `
<h3>${p.title}</h3>
<img src="${p.image}">
<p>$${p.price}</p>
<button>Ver detalle</button>
`;


card.querySelector("button").onclick = () => abrirModal(p);
productosDiv.appendChild(card);
});
}


iniciar();