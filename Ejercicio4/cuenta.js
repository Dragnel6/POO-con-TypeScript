var Cuenta = /** @class */ (function () {
    function Cuenta(nombre, cantidad, tipoCuenta, numeroCuenta) {
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.tipoCuenta = tipoCuenta;
        this.numeroCuenta = numeroCuenta;
    }
    Cuenta.prototype.depositar = function () {
        if (this.cantidad < 5) {
            console.log("El valor a depositar deber ser mayor a 5");
        }
        else {
            console.log("Se ha depositado $".concat(this.cantidad.toFixed(2), " en la cuenta de ").concat(this.nombre));
        }
    };
    Cuenta.prototype.retirar = function (valor) {
        if (valor < 5) {
            console.log("El valor a retirar debe ser mayor a 5");
        }
        else if (valor <= 0) {
            console.log("No ay nada que retirar");
        }
        else if (valor > this.cantidad) {
            console.log("No puede retirar $".concat(valor.toFixed(2), ". Solo tiene $").concat(this.cantidad.toFixed(2), " en la cuenta"));
        }
        else {
            this.cantidad -= valor;
            console.log("Se ha retirado $".concat(valor.toFixed(2), " de la cuenta de ").concat(this.nombre, ". Saldo actual: $").concat(this.cantidad.toFixed(2)));
        }
    };
    Cuenta.prototype.mostrarDatos = function () {
        console.log("Nombre: ".concat(this.nombre));
        console.log("Tipo de Cuenta: ".concat(this.tipoCuenta));
        console.log("N\u00FAmero de Cuenta: ".concat(this.numeroCuenta));
    };
    return Cuenta;
}());
//crear un objeto de la clase cuenta y probar los métodos
var miCuenta = new Cuenta("Juan Perez", 1000, "Ahorros", "123456789");
miCuenta.mostrarDatos();
miCuenta.depositar();
miCuenta.retirar(3); //no debe permitir retirar menos de 5
miCuenta.retirar(6); //debe permitir
miCuenta.retirar(5); //deber ser validado
