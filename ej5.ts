export class Persona {
  private readonly _dni: string;
  nombre: string;
  private _edad: number = 0;
  private _email: string = "";

  constructor(dni: string, nombre: string, edad: number, email: string) {
    this._dni = dni;
    this.nombre = nombre;
    this.edad = edad; // llama al setter set edad()
    this.email = email; //llama al setter set email()
  }

  get dni(): string {
    return this._dni;
  }

  get edad(): number {
    return this._edad;
  }

  set edad(valor: number) {
    if (valor < 0 || valor > 120) {
      throw new Error("La edad debe estar entre 0 y 120 años.");
    }
    this._edad = valor;
  }

  get email(): string {
    return this._email;
  }

  set email(valor: string) {
    if (!valor.includes("@")) {
      throw new Error("El formato de correo electrónico no es valido");
    }
    this._email = valor;
  }

  get esMayorDeEdad(): boolean {
    return this._edad >= 18;
  }

  get datosPublicos(): string {
    return `${this.nombre} (Mayor de edad: ${this.esMayorDeEdad ? "Sí" : "No"})`;
  }
}

const persona1 = new Persona(
  "46123456",
  "Facundo Cristaldo",
  20,
  "facu@example.com",
);

console.log("Datos publicos:", persona1.datosPublicos);
console.log("es mayor de edad?:", persona1.esMayorDeEdad);

persona1.edad = 17;
console.log("dueva edad:", persona1.edad);
console.log("datos publicos actualizados:", persona1.datosPublicos);

try {
  persona1.edad = 150;
} catch (error: any) {
  console.log("error esperado en edad:", error.message);
}

try {
  persona1.email = "correo_invalido.com";
} catch (error: any) {
  console.log("error esperado en email:", error.message);
}
