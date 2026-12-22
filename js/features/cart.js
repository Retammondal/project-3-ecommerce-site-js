import {getItem, setItem} from "../storage/storage.js";

let cartItems = getItem('cart')             // if i have no carts details auto [] will come i have did in Storage.js

export function getCartItems(){
    return cartItems;               
}

export function addToCart(item_data) {
    const isExist = cartItems.some((p) => p.id === item_data.id)
    if (!isExist) {                                                 // if doesn't exist it will add; some will also work if cartItems is []
        const final_data = { cartQuantity: 1, ...item_data }
        cartItems = [final_data, ...cartItems]
    } 
    setItem('cart', cartItems)
}

export function removeFromCart(product_id){
    cartItems = cartItems.filter((p)=>p.id !== product_id)

    setItem('cart', cartItems);
}

export function updateCartQuantity(product_id, newQuantity){
    const product = cartItems.find((p)=>p.id === product_id);       // * find give reference so modifying it will modify original one..

    if (product && newQuantity >= 1){               // if product and both quantity is valid
        product.cartQuantity = newQuantity
        setItem('cart', cartItems)
    }
}

// Increase Cart Quantity --> updateCartQuantity(productId, currentQuantity + 1)
// Decrease Cart Quantity --> updateCartQuantity(productId, currentQuantity - 1)