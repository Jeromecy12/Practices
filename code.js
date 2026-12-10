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

