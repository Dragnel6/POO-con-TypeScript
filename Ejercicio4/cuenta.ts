class Cuenta {

    // Atributos de la clase Cuenta
    nombre: string;
    cantidad: number;
    tipoCuenta: string;
    numeroCuenta: string;
     
    // Constructor de la clase Cuenta
    constructor(nombre: string, cantidad: number, tipoCuenta: string, numeroCuenta: string) {
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.tipoCuenta = tipoCuenta;
        this.numeroCuenta = numeroCuenta;
    }
    // Métodos de la clase Cuenta
    depositar(): void {
      if (this.cantidad < 5){
        console.log("El valor a depositar deber ser mayor a 5");
      } else{
        console.log(`Se ha depositado $${this.cantidad.toFixed(2)} en la cuenta de ${this.nombre}`);

      }

    }
    retirar(valor: number): void {
        if (valor < 5) {
            console.log("El valor a retirar debe ser mayor a 5");
        } else if (valor <= 0) {
            console.log("No ay nada que retirar");
        } else if (valor > this.cantidad) {
            console.log(`No puede retirar $${valor.toFixed(2)}. Solo tiene $${this.cantidad.toFixed(2)} en la cuenta`);
        } else {
            this.cantidad -= valor;
            console.log(`Se ha retirado $${valor.toFixed(2)} de la cuenta de ${this.nombre}. Saldo actual: $${this.cantidad.toFixed(2)}`);
        }

    }

    mostrarDatos(): void {
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Tipo de Cuenta: ${this.tipoCuenta}`);
        console.log(`Número de Cuenta: ${this.numeroCuenta}`);
    }
}
//crear un objeto de la clase cuenta y probar los métodos
const miCuenta = new Cuenta("Juan Perez", 1000, "Ahorros", "123456789");
miCuenta.mostrarDatos();
miCuenta.depositar();
miCuenta.retirar(3); //no debe permitir retirar menos de 5
miCuenta.retirar(6); //debe permitir
miCuenta.retirar(5); //deber ser validado

