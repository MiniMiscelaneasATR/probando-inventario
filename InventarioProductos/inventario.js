// Archivo de inventario: define la clase Producto y muestra ejemplos de uso

// Clase Producto: representa un producto con nombre, precio y stock
class Producto {
  // Inicializa un producto con nombre, precio y stock
  constructor(nombre, precio, stock) {
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
  }

  // Vende una cantidad si hay stock suficiente; disminuye el stock y devuelve un mensaje
  vender(cantidad) {
    if (cantidad <= this.stock) {
      this.stock -= cantidad;
      return `Venta realizada: ${cantidad} unidad(es) de ${this.nombre}. Stock restante: ${this.stock}`;
    } else {
      return `No hay suficiente stock de ${this.nombre} para realizar la venta.`;
    }
  }

  // Reponer: aumenta el stock y devuelve un mensaje con el nuevo stock
  reponer(cantidad) {
    this.stock += cantidad;
    return `Stock de ${this.nombre} aumentado a ${this.stock}.`;
  }

  // Getter que devuelve una descripción legible del producto
  get informacion() {
    return `Producto: ${this.nombre} | Precio: $${this.precio} | Stock: ${this.stock}`;
  }

  // Método estático para comparar precios entre dos productos y devolver el nombre del más caro
  static compararPrecio(prodA, prodB) {
    return prodA.precio > prodB.precio ? prodA.nombre : prodB.nombre;
  }
}

// --- Ejemplos de uso ---

// Crear instancias de productos para pruebas
const prod1 = new Producto('Teclado', 25000, 10);
const prod2 = new Producto('Mouse', 12000, 5);

// Mostrar información inicial del producto
console.log(prod1.informacion); // Información inicial

// Simular una venta y mostrar el resultado
console.log(prod1.vender(3)); // Simula venta

// Reponer stock y mostrar el nuevo estado
console.log(prod1.reponer(5));
console.log(prod1.informacion); // Nuevo stock tras reponer

// Comparar precios entre dos productos y mostrar el más caro
console.log(`El producto más caro es: ${Producto.compararPrecio(prod1, prod2)}`);

// Crear una lista de productos y filtrar los que están por debajo de cierto stock
const listaProductos = [prod1, prod2, new Producto('Monitor', 55000, 2)];
const productosBajoStock = listaProductos.filter(prod => prod.stock < 5);
// Mostrar información de los productos con bajo stock
console.log(productosBajoStock.map(prod => prod.informacion));
