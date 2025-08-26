import { IBibliotecaItem } from "../interfaces/IBibliotecaItem.js";

// modelar un sistema básico de gestión de una biblioteca.
// La biblioteca cuenta con materiales (libros y revistas) y usuarios
// que pueden pedir prestados dichos materiales.

export abstract class Material implements IBibliotecaItem {
  readonly id: string;
  titulo: string;
  autor: string;
  protected prestado: boolean;

  constructor(id: string, titulo: string, autor: string) {
    this.id = id;
    this.titulo = titulo;
    this.autor = autor;
    this.prestado = false;
  }

  mostrarInfo(): void {
    console.log(`ID: ${this.id}`);
    console.log(`Título: ${this.titulo}`);
    console.log(`Autor: ${this.autor}`);
    console.log(`Disponible: ${this.disponible ? "Sí" : "No"}`);
  }

  get disponible(): boolean {
    return !this.prestado;
  }

  set disponible(valor: boolean) {
    this.prestado = !valor;
  }
}
