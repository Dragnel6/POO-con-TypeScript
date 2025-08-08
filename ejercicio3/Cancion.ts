class Cancion {
    public titulo: string;
    public genero: string;
    private _autor: string;

    constructor(titulo: string, genero: string) {
        this.titulo = titulo;
        this.genero = genero;
        this._autor = "Desconocido";
    }

    //getter del autor
    get autor(): string {
        return this._autor;
    }

    //setter del autor
    set autor(nuevoAutor: string) {
        this._autor = nuevoAutor;
    }

    //metodo para mostrar los datos
    mostrarDatos(): void {
        console.log(`Título: ${this.titulo}`);
        console.log(`Género: ${this.genero}`);
        console.log(`Autor: ${this._autor}`);
    }
}
const cancion1 = new Cancion("Imagine", "Pop");

//asignar el autor usando el setter
cancion1.autor = "John Lennon";

//mostrar los datos de la canción
cancion1.mostrarDatos();