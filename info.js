//Створила клас Avto
//Зберігає назву, brand, model, fuel, horsepower, price
class Avto {
    //викликається коли ми пишемо new Avto ()
    constructor(brand, model, fuel, horsepower, price) {
        this.brand = brand;
        this.model = model;
        this.fuel = fuel;
        this.horsepower = horsepower;
        this.price = price
    }
}
//На основі класу створив об'єкт(екземпляр) navara
const navara = new Avto ("NISAN", "NAVARA", "дизель","190 к.с", 20500);
console.log(navara);
const maxima = new Avto ("NISAN", "Maxima", "бензин","300 к.с", 16500);
console.log(maxima);
const x5 = new Avto ("BMW", "X5", "бензин","462 к.с", 50500);
console.log(x5);
