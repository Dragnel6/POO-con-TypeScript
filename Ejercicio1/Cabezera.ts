//Definimos una interfaz para aplicar abstraccion 

interface IcabeceraPagina {
    ObtenerEstilos(): void;
    establecerAlineacion(alineacion: 'izquierda' | 'centro' | 'izquierda'): void;
    imprimirPropiedades(): void;
}
//clase base que implementa la interfaz
class CabeceraPagina implements IcabeceraPagina {
    //encapsulamiento con propiedades provadas
    private titulo: string;
    private color : string;
    private fuentes : string;
    private alineacion: 'izquierda' | 'centro' | 'derecha';

    constructor (titulo: string){
        this.titulo = titulo;
        this.color = 'black';
        this.fuentes = 'Arial';
        this.alineacion = 'centro'
    }

    //metodo 1: Adstraccion de los estilos 
    public ObtenerEstilos(): void {
        this.color = 'blue';
        this.fuentes = 'Verdana';
        console.log(`Estilos obtenidos: Color - ${this.color}, Fuente - ${this.fuentes}`);
    }

    //metodo 2: Establecer alineacion
    public establecerAlineacion(alineacion: "izquierda" | "centro" | "derecha"): void {
        this.alineacion = alineacion;
        console.log(`Alineación establecida: ${this.alineacion}`);

    }

    //metodo 3: imprimir propiedades
    public imprimirPropiedades(): void {
        console.log(`\nCABECERA DE PÁGINA`);
        console.log(`Título: ${this.titulo}`);
        console.log(`Color: ${this.color}`);
        console.log(`Fuente: ${this.fuentes}`);
        console.log(`Alineación: ${this.alineacion}`);
    }
}

//crear una instancia de la clase CabeceraPagina
const miCabecera = new CabeceraPagina("Mi sitio web");

//llamar los metodos
miCabecera.ObtenerEstilos();
miCabecera.establecerAlineacion("derecha");
miCabecera.imprimirPropiedades();

