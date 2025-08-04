class Producto {
  constructor(nombre, precio, cantidadEnStock) {
    this.nombre = nombre;
    this.precio = precio;
    this.cantidadEnStock = cantidadEnStock;
  }
}

class Carrito {
  constructor() {
    this.productos = [];
  }

  agregarProducto(producto, cantidad) {
    if (cantidad > producto.cantidadEnStock) {
      alert(`No hay suficiente stock de ${producto.nombre}`);
      return;
    }
    // Buscar si ya está en el carrito
    const item = this.productos.find(p => p.producto === producto);
    if (item) {
      if (item.cantidad + cantidad > producto.cantidadEnStock) {
        alert(`No hay suficiente stock de ${producto.nombre}`);
        return;
      }
      item.cantidad += cantidad;
    } else {
      this.productos.push({ producto, cantidad });
    }
    producto.cantidadEnStock -= cantidad;
  }

  calcularTotal() {
    return this.productos.reduce((acc, item) => acc + item.producto.precio * item.cantidad, 0);
  }
}

// Crear productos (debes asegurarte que el orden coincida con las cards)
const productos = [
  new Producto('Producto 1', 1932.99, 5),
  new Producto('Producto 2', 154.99, 10),
  new Producto('Producto 3', 1, 20),
  new Producto('Producto 4', 819.99, 1)
];

const carrito = new Carrito();

// Vincular botones
document.querySelectorAll('.btn-agregar').forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    carrito.agregarProducto(productos[idx], 1);
    actualizarTotal();
  });
});

function actualizarTotal() {
  document.getElementById('total-carrito').textContent = `$${carrito.calcularTotal().toFixed(2)}`;
}

// Ventana emergente al hacer click en el carrito
document.querySelector('.carrito').addEventListener('click', () => {
  if (carrito.productos.length === 0) {
    alert('El carrito está vacío');
    return;
  }
  let detalles = 'Compra completada\n\n';
  carrito.productos.forEach(item => {
    detalles += `${item.producto.nombre} x${item.cantidad} - $${(item.producto.precio * item.cantidad).toFixed(2)}\n`;
  });
  detalles += `\nTotal: $${carrito.calcularTotal().toFixed(2)}`;
  alert(detalles);
});