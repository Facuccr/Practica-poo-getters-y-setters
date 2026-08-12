export class CuentaBancaria {
  readonly titular: string;
  private saldo: number;
  private historial: string[];

  constructor(titular: string, saldoInicial: number) {
    if (saldoInicial < 0) {
      throw new Error("el saldo inicial no puede ser negativo");
    }
    this.titular = titular;
    this.saldo = saldoInicial;
    this.historial = [`deposito inicial: +${saldoInicial}`];
  }

  depositar(monto: number): void {
    if (monto <= 0) {
      throw new Error("el monto a depositar debe ser mayor a 0");
    }
    this.saldo += monto;
    this.historial.push(`deposito: +${monto}`);
  }

  retirar(monto: number): void {
    if (monto <= 0) {
      throw new Error("el monto a retirar debe ser mayor a 0");
    }
    if (monto > this.saldo) {
      throw new Error("saldo insuficiente para realizar el retiro");
    }
    this.saldo -= monto;
    this.historial.push(`retiro: -${monto}`);
  }

  consultarSaldo(): number {
    return this.saldo;
  }

  obtenerHistorial(): string[] {
    return [...this.historial];
  }
}

const miCuenta = new CuentaBancaria("Facundo Cristaldo", 5000);

miCuenta.depositar(2000);
miCuenta.retirar(1500);

console.log("Titular:", miCuenta.titular);
console.log("Saldo actual:", miCuenta.consultarSaldo());

const historialCopia = miCuenta.obtenerHistorial();
console.log("Historial:", historialCopia);

historialCopia.push("deposito falso: +1000000");

console.log("Historial real protegido:", miCuenta.obtenerHistorial());
