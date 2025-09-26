import fs from 'fs';

//Clase para representar un SuperHeroe
class SuperHeroe {
    constructor(
         id, nombreSuperHeroe, nombreReal, nombreSociedad, edad, planetaOrigen, debilidad, poder, habilidadEspecial, aliado, enemigo
    ){
        this.id = id;
        this.nombreSuperHeroe = nombreSuperHeroe;
        this.nombreReal = nombreReal;
        this.nombreSociedad = nombreSociedad;
        this.edad = edad;
        this.planetaOrigen = planetaOrigen;
        this.debilidad = debilidad;
        this.poder = poder;
        this.habilidadEspecial = habilidadEspecial;
        this.aliado = aliado;
        this.enemigo = enemigo;
    }
}

//Funcion para leer y ordenar los superHeroes
export function leerSuperHeroes(ruta){
    const datos = fs.readFileSync(ruta, 'utf8');
    const superHeroesArray = JSON.parse(datos);

    //Convertir a instancias de SuperHeroe
    const superHeroes = superHeroesArray.map(
        hero => new SuperHeroe(hero.id, hero.nombreSuperHeroe, hero.nombreReal, hero.nombreSociedad, hero.edad, hero.planetaOrigen, hero.debilidad, hero.poder, hero.habilidadEspecial, hero.aliado, hero.enemigo)
    );

    //ordenar por nombre de superHeroe
    superHeroes.sort((a, b) => a.nombreSuperHeroe.localeCompare(b.nombreSuperHeroe));
    return superHeroes;
};

//Nueva funcio para agregar SuperHeroes
export function agregarSuperheroes(rutaOriginal, rutaNuevos){
    const datosOriginales = fs.readFileSync(rutaOriginal, 'utf8');
    const datosNuevos = fs.readFileSync(rutaNuevos, 'utf8');

    const superHeroesOriginales = JSON.parse(datosOriginales);
    const nuevosSuperheroes = JSON.parse(datosNuevos);

    //convertir los nuevos superheroes a instancias de Superheroe
    const instanciasNuevas = nuevosSuperheroes.map(hero => new SuperHeroe(hero.id, hero.nombreSuperHeroe, hero.nombreReal, hero.nombreSociedad, hero.edad, hero.planetaOrigen, hero.debilidad, hero.poder, hero.habilidadEspecial, hero.aliado, hero.enemigo));

    //combinar listas
    const listaActualizada = [...superHeroesOriginales, ...instanciasNuevas];

    //guardas la lista actualizada
    fs.writeFileSync(rutaOriginal, JSON.stringify(listaActualizada, null,2),'utf8');
    console.log(`Lista de superheroes actualizada con exito.`);

};