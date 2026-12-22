import {
    getCartItems,
    removeFromCart,
    updateCartQuantity
} from "../features/cart.js";

import { updateCartCount, updateWishListCount } from "../ui/header.js";
import { convertToINR } from "../utils/helpers.js";
import { addToWishlist } from "../features/wishlist.js";

const cartContainer = document.querySelector("#cart-container")                         // Cart Page

function loadCartDetails() {
    if (!cartContainer) {                // prematurely return so that doesn't run for other cases
        return;
    }
    const productCart = document.querySelector("#product-cart-container")
    const emptyCart = document.querySelector("#empty-cart-container")
    const cartItems = getCartItems();

    console.log(cartItems);
    if (cartItems.length === 0) {
        productCart.classList.add("hidden")
        emptyCart.classList.remove("hidden")
        return
    }

    emptyCart.classList.add("hidden")
    productCart.classList.remove("hidden")
    productCart.textContent = "";

    const innerDiv1 = document.createElement("div")         // cartItems container
    const innerDiv2 = document.createElement("div")        // checkout container

    innerDiv1.classList = "lg:col-span-2 bg-white border border-gray-200 rounded-2xl divide-y divide-gray-100 overflow-hidden shadow-sm"
    innerDiv2.classList = "bg-white border border-gray-200 rounded-2xl p-6 shadow-sm sticky top-24"

    let cartTotal = 0

    cartItems.forEach((p) => {
        const div = document.createElement("div");
        // div.textContent = ""
        cartTotal = cartTotal + Number(convertToINR(p.price * p.cartQuantity))

        const card = `
      <div class="p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-between">
        <div class="flex items-center gap-4 w-full sm:w-auto flex-1 min-w-0">
          <div class="w-20 h-20 sm:w-24 sm:h-24 bg-gray-50 border border-gray-200 rounded-xl p-2 flex items-center justify-center shrink-0">
            <img src=${p.thumbnail} alt=${p.title} class="max-h-full max-w-full object-contain">
          </div>
          <div class="min-w-0 flex-1">
            <a href="/product-details.html?id=${p.id}" class="text-sm sm:text-base font-semibold text-gray-900 hover:text-orange-600 line-clamp-2 transition" title="Essence Mascara Lash Princess">
              ${p.title}
            </a>
            <p class="text-xs text-gray-500 mt-2">₹${convertToINR(p.price)} each</p>
          </div>
        </div>
        <div class="flex items-center justify-between sm:justify-end gap-4 sm:gap-6 w-full sm:w-auto shrink-0">
          <div class="flex items-center border border-gray-200 rounded-lg bg-white overflow-hidden">
            <button type="button" class="cart-qty-minus p-2 text-gray-600 hover:text-orange-600 hover:bg-orange-50 transition" aria-label="Decrease quantity">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
              </svg>
            </button>
            <span class="w-9 text-center text-sm font-semibold text-gray-800 select-none">${p.cartQuantity}</span>
            <button type="button" class="cart-qty-plus p-2 text-gray-600 hover:text-orange-600 hover:bg-orange-50 transition" aria-label="Increase quantity">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
              </svg>
            </button>
          </div>
          <div class="w-20 text-right">
            <span class="text-sm font-bold text-gray-900">₹${convertToINR(p.price * p.cartQuantity)}</span>
          </div>
          <button type="button" class="cart-wishlist-btn text-gray-400 hover:text-orange-600 hover:bg-orange-50 p-2 rounded-lg transition" title="Add to Wishlist" aria-label="Add to Wishlist">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
            </svg>
          </button>
          <button type="button" class="cart-remove-btn text-gray-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition" title="Remove from cart" aria-label="Remove item">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
            </svg>
          </button>
        </div>
      </div>`

        div.innerHTML = card
        innerDiv1.append(div)

        // * Why we are using Event Listener for each independent cartItems rather than EventDelegation
        // b/c it's wishlist/cartitems where number of childs are generally less so we can apply 
        // Event Listener for independent
        div.addEventListener('click', (e) => {
            e.stopPropagation();
            const removeCartBtn = e.target.closest(".cart-remove-btn")
            const cartWishlistBtn = e.target.closest(".cart-wishlist-btn")
            const increaseCart = e.target.closest(".cart-qty-plus")
            const decreaseCart = e.target.closest(".cart-qty-minus")
            if (removeCartBtn) {
                removeFromCart(p.id);
                // console.log(wishListProducts);
                updateCartCount();
                loadCartDetails();
            }
            if (cartWishlistBtn) {
                addToWishlist(p);
                removeFromCart(p.id);

                updateCartCount();
                updateWishListCount();
                loadCartDetails()
            }
            if (increaseCart) {
                updateCartQuantity(p.id, p.cartQuantity + 1);
                loadCartDetails();
            }
            if (decreaseCart) {
                if (p.cartQuantity === 1) {
                    removeFromCart(p.id);
                    updateCartCount();
                } else {
                    updateCartQuantity(p.id, p.cartQuantity - 1);
                }

                loadCartDetails();
            }
        })

    })

    innerDiv2.innerHTML = `
            <h2 class="text-lg font-bold text-gray-900 mb-4 pb-3 border-b border-gray-200">
            Order Summary
            </h2>
            <div class="flex items-center justify-between text-base font-semibold text-gray-900 mb-6">
            <span>Total Amount</span>
            <span class="text-xl font-bold text-orange-600">₹${cartTotal}</span>
            </div>
            <button type="button" id="checkout-btn"
            class="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-4 rounded-lg shadow-sm transition-colors duration-200 text-center">
            Proceed to Checkout
            </button>
        `

    productCart.append(innerDiv1)
    productCart.append(innerDiv2)


}

export function initCartPage(){
    if (!cartContainer) return;
    
    loadCartDetails()
}