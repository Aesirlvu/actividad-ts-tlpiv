import { IUsuario } from "../interfaces/IUsuario.js";
import { Material } from "./Material.js";

export class Usuario implements IUsuario {
  readonly id: string;
  private materialesPrestados: Material[] = [];
  fechaPrestamo: string | null = null;
  nombre: string;

  constructor(id: string, nombre: string) {
    this.id = id;
    this.nombre = nombre;
  }

  prestar(material: Material): void {
    if (material.disponible) {
      this.materialesPrestados.push(material);
      console.log(`👍 Se ha prestado: ${material.titulo}`);
      this.fechaPrestamo = new Date().toISOString();
      material.disponible = false;
    } else {
      console.log(`👎 El ${material.titulo} no está disponible.`);
    }
  }

  mostrarPrestados() {
    console.log("📚 Materiales prestados:");
    this.materialesPrestados.forEach((material) => {
      console.log(`- ${material.titulo}`);
    });
  }

  mostrarUltimoPrestamo() {
    if (this.materialesPrestados.length > 1) {
      const ultimoMaterial: Material | undefined =
        this.materialesPrestados[this.materialesPrestados.length - 1];
      console.log(`🔎 Último material prestado: ${ultimoMaterial?.titulo}`);

      if (ultimoMaterial) {
        console.log(
          `📅 Fecha de préstamo: ${this.fechaPrestamo} del material ${ultimoMaterial.titulo} 📕`
        );
      }
    }
  }

  devolver(material: Material): void {
    const index = this.materialesPrestados.indexOf(material);
    if (index > -1) {
      this.materialesPrestados.splice(index, 1);
      console.log(`⬇️ Se ha devuelto: ${material.titulo}`);
      material.disponible = true;
    } else {
      console.log(`👎 No se encontró el material: ${material.titulo}`);
    }
  }
}
