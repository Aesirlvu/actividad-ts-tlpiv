import { Material } from "./Material.js";

export class Revista extends Material {
  edicion: string;

  constructor(id: string, titulo: string, autor: string, edicion: string) {
    super(id, titulo, autor);
    this.edicion = edicion;
  }

  mostrarInfo(): void {
    super.mostrarInfo();
    console.log(`Edición: ${this.edicion}`);
  }
}
