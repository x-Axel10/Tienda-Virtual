const API_URL = "https://fakestoreapi.com/products";


async function obtenerProductos() {
const response = await fetch(API_URL);
return await response.json();
}