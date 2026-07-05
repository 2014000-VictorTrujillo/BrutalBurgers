let pedido = {
  hamburguesa: "",
  precio: 0,
  tipo: "",
  acompanamiento: "",
  bebida: "",
  total: 0
};

function mostrarPantalla(id) {
  let pantallas = document.querySelectorAll(".pantalla");

  pantallas.forEach(function(pantalla) {
    pantalla.classList.remove("activa");
  });

  document.getElementById(id).classList.add("activa");
}

function seleccionarHamburguesa(nombre, precio) {
  pedido.hamburguesa = nombre;
  pedido.precio = precio;
  pedido.total = precio;

  mostrarPantalla("tipo");
}

function tipoNormal() {
  pedido.tipo = "Solo Hamburguesa";
  pedido.acompanamiento = "No incluye";
  pedido.bebida = "No incluye";
  pedido.total = pedido.precio;

  mostrarResumen();
  mostrarPantalla("carrito");
}

function tipoMenu() {
  pedido.tipo = "Menú Completo";
  pedido.total = pedido.precio + 18;

  mostrarPantalla("acompanamiento");
}

function acompanamiento(nombre) {
  pedido.acompanamiento = nombre;

  mostrarPantalla("bebidas");
}

function bebida(nombre) {
  pedido.bebida = nombre;

  mostrarResumen();
  mostrarPantalla("carrito");
}

function mostrarResumen() {
  let contenedor = document.getElementById("pedido");
  let total = document.getElementById("total");

  contenedor.innerHTML = `
    <h2>Resumen del Pedido</h2>
    <p><strong>Hamburguesa:</strong> ${pedido.hamburguesa}</p>
    <p><strong>Tipo:</strong> ${pedido.tipo}</p>
    <p><strong>Acompañamiento:</strong> ${pedido.acompanamiento}</p>
    <p><strong>Bebida:</strong> ${pedido.bebida}</p>
  `;

  total.textContent = "Total: Q" + pedido.total;
}