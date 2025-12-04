// 1. Interface Véhicule
interface Vehicule {
  make: string;
  model: string;
  year: number;
  start(): void; // méthode qui renvoie void
}

// 2. Classe Voiture qui implémente l’interface
class Voiture implements Vehicule {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
{/*Initialisation des proprietes*/}
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}

// 3. Création d'une instance de Voiture
const myCar = new Voiture("Toyota", "Camry", 2022);

// 4. Appel de la méthode start()
myCar.start();
