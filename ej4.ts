import { Empleado, EmpleadoFijo } from "./ej3.ts";

export class EmpleadoPorHoras extends Empleado {
  private horasTrabajadas: number;
  private valorHora: number;

  constructor(
    nombre: string,
    antiguedad: number,
    horasTrabajadas: number,
    valorHora: number,
  ) {
    super(nombre, antiguedad);
    this.horasTrabajadas = horasTrabajadas;
    this.valorHora = valorHora;
  }

  override calcularSueldo(): number {
    return this.horasTrabajadas * this.valorHora;
  }
}

export class EmpleadoPorComision extends Empleado {
  private ventasDelMes: number;
  private porcentajeComision: number;

  constructor(
    nombre: string,
    antiguedad: number,
    ventasDelMes: number,
    porcentajeComision: number,
  ) {
    super(nombre, antiguedad);
    this.ventasDelMes = ventasDelMes;
    this.porcentajeComision = porcentajeComision;
  }

  override calcularSueldo(): number {
    return this.ventasDelMes * (this.porcentajeComision / 100);
  }
}

export function calcularNomina(empleados: Empleado[]): number {
  return empleados.reduce((acc, emp) => acc + emp.calcularSueldo(), 0);
}

const empleados: Empleado[] = [
  new EmpleadoFijo("jorge", 5, 600000),
  new EmpleadoPorHoras("luis", 2, 160, 3500),
  new EmpleadoPorComision("maria", 1, 2000000, 10),
];

for (const emp of empleados) {
  console.log(emp.describir());
}

console.log("Total a pagar:", calcularNomina(empleados));
