var Cancion = /** @class */ (function () {
    function Cancion(titulo, genero) {
        this.titulo = titulo;
        this.genero = genero;
        this._autor = "Desconocido";
    }
    Object.defineProperty(Cancion.prototype, "autor", {
        //getter del autor
        get: function () {
            return this._autor;
        },
        //setter del autor
        set: function (nuevoAutor) {
            this._autor = nuevoAutor;
        },
        enumerable: false,
        configurable: true
    });
    //metodo para mostrar los datos
    Cancion.prototype.mostrarDatos = function () {
        console.log("T\u00EDtulo: ".concat(this.titulo));
        console.log("G\u00E9nero: ".concat(this.genero));
        console.log("Autor: ".concat(this._autor));
    };
    return Cancion;
}());

var cancion1 = new Cancion("Imagine", "Pop");
//asignar el autor usando el setter
cancion1.autor = "John Lennon";
//mostrar los datos de la canción
cancion1.mostrarDatos();
