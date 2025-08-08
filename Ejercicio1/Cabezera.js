//Definimos una interfaz para aplicar abstraccion 
//clase base que implementa la interfaz
var CabeceraPagina = /** @class */ (function () {
    function CabeceraPagina(titulo) {
        this.titulo = titulo;
        this.color = 'black';
        this.fuentes = 'Arial';
        this.alineacion = 'centro';
    }
    //metodo 1: Adstraccion de los estilos 
    CabeceraPagina.prototype.ObtenerEstilos = function () {
        this.color = 'blue';
        this.fuentes = 'Verdana';
        console.log("Estilos obtenidos: Color - ".concat(this.color, ", Fuente - ").concat(this.fuentes));
    };
    //metodo 2: Establecer alineacion
    CabeceraPagina.prototype.establecerAlineacion = function (alineacion) {
        this.alineacion = alineacion;
        console.log("Alineaci\u00F3n establecida: ".concat(this.alineacion));
    };
    //metodo 3: imprimir propiedades
    CabeceraPagina.prototype.imprimirPropiedades = function () {
        console.log("\nCABECERA DE P\u00C1GINA");
        console.log("T\u00EDtulo: ".concat(this.titulo));
        console.log("Color: ".concat(this.color));
        console.log("Fuente: ".concat(this.fuentes));
        console.log("Alineaci\u00F3n: ".concat(this.alineacion));
    };
    return CabeceraPagina;
}());
//crear una instancia de la clase CabeceraPagina
var miCabecera = new CabeceraPagina("Mi sitio web");
//llamar los metodos
miCabecera.ObtenerEstilos();
miCabecera.establecerAlineacion("derecha");
miCabecera.imprimirPropiedades();
