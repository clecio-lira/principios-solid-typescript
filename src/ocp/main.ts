// ### Open/Closed Principle (OCP):
//     Uma classe deve ser aberta para extensão, mas fechada para modificação. Isso significa que você deve ser capaz de adicionar novas funcionalidades a uma classe sem precisar alterar seu código existente.

import { Message } from "./services/message"
import { Order } from "./classes/order"
import { Persistency } from "./services/persistency"
import { Product } from "./classes/products"
import { ShoppingCart } from "./classes/shopping-cart"
import { FiftyPercentDiscount, NoDiscount, TenPercentDiscount } from "./classes/discount"

const fiftyPercentDiscount = new FiftyPercentDiscount()
const tenPercentDiscount = new TenPercentDiscount()
const noDiscount = new NoDiscount()

const shoppingCart = new ShoppingCart(tenPercentDiscount)

const message = new Message()
const persistency = new Persistency()
const order = new Order(shoppingCart, message, persistency)

shoppingCart.addItem(new Product("camisa", 49.99))
shoppingCart.addItem(new Product("caderno", 29.99))
shoppingCart.addItem(new Product("lapis", 1.99))

console.log(shoppingCart.items)
console.log(shoppingCart.total())
console.log(shoppingCart.totalWithDiscount())
console.log(order.orderStatus)
order.checkout()
console.log(order.orderStatus)