import { Material } from "./Material.js";

export class Libro extends Material {
  paginas: number;
  genero!: string;

  constructor(
    id: string,
    titulo: string,
    autor: string,
    paginas: number,
    genero: string
  ) {
    super(id, titulo, autor);
    this.paginas = paginas;
    this.genero = genero;
  }

  mostrarInfo(): void {
    super.mostrarInfo();
    console.log(`Páginas: ${this.paginas}`);
    console.log(`Género: ${this.genero}`);
  }
}
