import {leerSuperHeroes, agregarSuperheroes} from './utils.mjs';

const archivoOriginal = './superheroes.txt';
const archivoNuevos = './agregarSuperheroes.txt';

//agregar nuevo superHeroes
agregarSuperheroes(archivoOriginal, archivoNuevos);

//Leer y mostrar la lista actualizada de superheroes ordenada
const superHeroes = leerSuperHeroes(archivoOriginal);
console.log(`SuperHeroes Ordenadados:`);
console.log(superHeroes);