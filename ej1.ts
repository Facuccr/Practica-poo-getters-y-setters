export class Producto {
  nombre: string;
  precio: number;
  categoria: string;
  stock: number;

  constructor(
    nombre: string,
    precio: number,
    categoria: string,
    stock: number,
  ) {
    this.nombre = nombre;
    this.precio = precio;
    this.categoria = categoria;
    this.stock = stock;
  }

  describir(): string {
    return `${this.nombre} (${this.categoria}) $${this.precio} - ${this.stock} unidades`;
  }

  hayStock(cantidad: number): boolean {
    return this.stock >= cantidad;
  }

  venderUnidad(cantidad: number): void {
    if (this.hayStock(cantidad)) {
      this.stock -= cantidad;
    } else {
      //lanzo error porque vender sin producto dejaria un stock negativo en el sistema
      throw new Error(
        `Stock insuficiente, se intento vender ${cantidad}, pero solo hay ${this.stock}`,
      );
    }
  }

  aplicarDescuento(porcentaje: number): number {
    const descuento = this.precio * (porcentaje / 100);
    return this.precio - descuento;
  }
}
const teclado = new Producto("Teclado", 10000, "electronica", 5);

console.log(teclado.describir());
console.log(teclado.hayStock(3));
teclado.venderUnidad(3);
console.log("precio con descuento del 15%", teclado.aplicarDescuento(15));
console.log("precio original", teclado.precio);
