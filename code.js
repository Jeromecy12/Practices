//creating classes, and create objects by colling constructor fuction using new keword
class Product {
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }

    displayProduct() {
        console.log(`Product Name: ${this.name}`)
        console.log(`Product Price: ${this.price}`)
    }

    displaySalesTotal(salesTaxes) {
        const total = this.price + (this.price * salesTaxes)
        console.log(total)
    }
}

const salesTaxes = 0.05;
const product1 = new Product("pant", 20,000);
const product2 = new Product("shirt", 40000);
const product3 = new Product("skirt", 60,000);
const product4 = new Product()

product1.displaySalesTotal()


//How to iterate a set, there are multiple way you can iterate over set

const mySet = new Set([2, 4, 9, 5])
//using for of loop
for (set of mySet) {
    console.log(set)
}

//using values
for (value of mySet.values()) {
    console.log(value)
}

// iterate with forEach()

mySet.forEach(value => {
    console.log(value)
})

//iterate with entries
for (let [key, value] of mySet.entries()) {
    console.log(key, value)
}
