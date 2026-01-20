class Animals {
  static maxAge = 100;
  static maxWeight = 1000;

  constructor(name, age, weight, limbAmount) {
    this.name = name;
    this.age = age;
    this.weight = weight;
    this.limbAmount = limbAmount;
  }
  static isAnimal(obj) {
    return obj instanceof Animals;
  }

  eat() {
    console.log("animals is eating.");
  }
  move() {
    console.log("animals is moving.");
  }
  say() {
    console.log("animals is making a sound.");
  }
}

class Mammals extends Animals {
  static maxAge = 30;
  static maxWeight = 500;

  constructor(name, age, weight, limbAmount) {
    super(name, age, weight, limbAmount);
  }
  static isMammals(obj) {
    return obj instanceof Mammals;
  }
}

class Birds extends Animals {
  static maxAge = 15;
  static maxWeight = 20;

  constructor(name, age, weight, limbAmount) {
    super(name, age, weight, limbAmount);
  }
  static isBirds(obj) {
    return obj instanceof Birds;
  }
  move() {
    console.log("Bird is flying");
  }

  say() {
    console.log("Bird is chirping");
  }
  eat() {
    console.log("Bird is eating seeds.");
  }
}

class Fish extends Animals {
  static maxAge = 10;
  static maxWeight = 50;

  constructor(name, age, weight, limbAmount) {
    super(name, age, weight, limbAmount);
  }
  static isFish(obj) {
    return obj instanceof Fish;
  }
  move() {
    console.log("Fish is swimming");
  }

  say() {
    console.log("Fish is silent");
  }
  eat() {
    console.log("Fish is eating algae.");
  }
}

class Predators extends Mammals {
  static maxAge = 20;
  static maxWeight = 100;

  constructor(name, age, weight, limbAmount) {
    super(name, age, weight, limbAmount);
  }
  static isPredators(obj) {
    return obj instanceof Predators;
  }
}

class Whales extends Mammals {
  static maxAge = 60;
  static maxWeight = 300;

  constructor(name, age, weight, limbAmount) {
    super(name, age, weight, limbAmount);
  }
  static isWhales(obj) {
    return obj instanceof Whales;
  }
}

class Primates extends Mammals {
  static maxAge = 50;
  static maxWeight = 150;

  constructor(name, age, weight, limbAmount) {
    super(name, age, weight, limbAmount);
  }
  static isPrimates(obj) {
    return obj instanceof Primates;
  }
}

class Dog extends Predators {
  static maxAge = 20;
  static maxWeight = 100;

  constructor(name, age, weight, limbAmount) {
    super(name, age, weight, limbAmount);
  }
  static isDog(obj) {
    return obj instanceof Dog;
  }
  move() {
    console.log("Dog is running");
  }

  say() {
    console.log("Dog says: Woof!");
  }
  eat() {
    console.log("Dog is eating meat.");
  }
}

class Dolphin extends Whales {
  static maxAge = 60;
  static maxWeight = 300;

  constructor(name, age, weight, limbAmount) {
    super(name, age, weight, limbAmount);
  }
  static isDolfin(obj) {
    return obj instanceof Dolfin;
  }
  move() {
    console.log("Dolphin is swimming fast");
  }

  say() {
    console.log("Dolphin clicks");
  }
  eat() {
    console.log("Dolphin is eating fish.");
  }
}

class Human extends Primates {
  static maxAge = 120;
  static maxWeight = 200;

  constructor(name, age, weight, limbAmount) {
    super(name, age, weight, limbAmount);
  }
  static isHuman(obj) {
    return obj instanceof Human;
  }
  move() {
    console.log("Human is walking");
  }

  say() {
    console.log("Human speaks");
  }
  eat() {
    console.log("Human is eating food.");
  }
}

//  ================= TEST =================

const animals = [
  new Birds(2, "Parrot", 1.5),
  new Birds(1, "Sparrow", 0.2),

  new Fish(1, "Goldfish", 0.3, 0),
  new Fish(3, "Carp", 2.5, 0),

  new Dog(5, "Rex", 30, 4),
  new Dog(2, "Buddy", 20, 4),

  new Dolphin(8, "Flipper", 150, 0),
  new Dolphin(4, "Blue", 120, 0),
  new Human(25, "Alice", 60),
  new Human(40, "Bob", 80),

  new Primates(30, "Charlie", 70),
  new Primates(35, "Diana", 65),

  new Predators(6, "Leo", 90),
  new Predators(4, "Tiger", 80),

  new Whales(50, "Willy", 250),
  new Whales(40, "Moby", 280),

  new Mammals(10, "Elephant", 500),
  new Mammals(12, "Giraffe", 400),

  new Animals(15, "Crocodile", 300),
  new Animals(20, "Tortoise", 200),
];

animals.forEach((a) => {
  console.log("\n---");
  console.log("Name:", a.name);
  console.log("Age:", a.age);
  console.log("Weight:", a.weight);
  console.log("Limbs:", a.limbAmount);
  a.move();
  a.say();
  a.eat();
});

console.log("\nStatic tests:");
console.log(Human.isHuman(animals[8])); // true
console.log(Birds.isBirds(animals[0])); // true
console.log(Fish.isFish(animals[0])); // false
console.log(Animals.isAnimal(animals[animals.length - 2])); // true
