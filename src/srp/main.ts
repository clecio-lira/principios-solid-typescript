// ### Single Responsibility Principle (SRP):
//     Uma classe deve ter apenas um motivo para mudar, ou seja, deve ter apenas uma responsabilidade.

import { Message } from "./services/message"
import { Order } from "./entities/order"
import { Persistency } from "./services/persistency"
import { Product } from "./entities/products"
import { ShoppingCart } from "./entities/shopping-cart"

const shoppingCart = new ShoppingCart()
const message = new Message()
const persistency = new Persistency()
const order = new Order(shoppingCart, message, persistency)

shoppingCart.addItem(new Product("camisa", 49.99))
shoppingCart.addItem(new Product("caderno", 29.99))
shoppingCart.addItem(new Product("lapis", 1.99))

console.log(shoppingCart.items)
console.log(shoppingCart.total())
console.log(order.orderStatus)
order.checkout()
console.log(order.orderStatus)