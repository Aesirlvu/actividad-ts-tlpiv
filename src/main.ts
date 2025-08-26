import { Libro } from "./models/Libro.js";
import { Revista } from "./models/Revista.js";
import { Usuario } from "./models/Usuario.js";

const usuario1 = new Usuario("1", "Juan Pérez");

const libro1 = new Libro(
  "1",
  "El Quijote",
  "Miguel de Cervantes",
  462,
  "sátira"
);

const libro2 = new Libro(
  "2",
  "Cien años de soledad",
  "Gabriel García Márquez",
  417,
  "realismo mágico"
);

const revista1 = new Revista(
  "2",
  "National Geographic",
  "National Geographic Society",
  "Marzo 2023"
);

usuario1.prestar(libro2);
usuario1.prestar(revista1);
usuario1.mostrarPrestados();
usuario1.mostrarUltimoPrestamo();
usuario1.devolver(libro2);
usuario1.mostrarPrestados();
