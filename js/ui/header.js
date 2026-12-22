import { getCartItems } from "../features/cart.js"
import { getWishlistItems } from "../features/wishlist.js"

const cartCount = document.querySelector("#cart-count")
const wishlistCount = document.querySelector("#wishlist-count")

export function updateCartCount(){
    if (!cartCount) return;

    cartCount.textContent = getCartItems().length;
}

export function updateWishListCount(){
    if (!wishlistCount) return;

    wishlistCount.textContent = getWishlistItems().length;
}