type Category = {
    computing: string;
    multimedia: string
}

type CategoryType = keyof Category
const catExample: CategoryType = 'computing'

interface Product {
    sku: string;
    price: number;
    getCategories: () => string[]
}

class Keyboard implements Product {
    sku: string = 'keyboard';
    price: number = 20;

    getCategories = () => ['Computing', 'Peripherals']
}

function save<T>(data: T) {
    localStorage.setItem('Product', JSON.stringify(data))
}

save({
    sku: '3452',
    price: 23.45,
    getCategories: () => ['Computing', 'Peripherals']
})
console.log(`PRODUCT DETAILS ${localStorage.getItem('Product')}`)

