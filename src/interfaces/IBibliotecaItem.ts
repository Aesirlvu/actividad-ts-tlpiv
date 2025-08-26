//Interfaz IBibliotecaItem que define propiedades y métodos de los materiales.
export interface IBibliotecaItem {
  readonly id: string;
  titulo: string;
  autor: string;
  mostrarInfo(): void;
}
