import { formatCategories, convertToINR } from "../utils/helpers.js";
import {
    getCartItems,
    addToCart,
    updateCartQuantity,
    removeFromCart
} from "../features/cart.js"
import { updateCartCount } from "../ui/header.js"
import { addToWishlist } from "../features/wishlist.js"
import { updateWishListCount } from "../ui/header.js"


const productDetailContainer = document.querySelector("#product-detail-container")      // Product page


async function loadProductDetails() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const url = `https://dummyjson.com/products/${id}`

    productDetailContainer.innerHTML = "Loading..."
    try {
        const response = await fetch(url);
        const data = await response.json();
        renderProductDetails(data)
    } catch (error) {

    }
}

function renderProductDetails(data) {
    const cartItems = getCartItems();
  const cartItem = cartItems.find((p) => p.id === data.id)

  productDetailContainer.innerHTML = ""

  if (data.message) {
    productDetailContainer.innerHTML = "Failed to load product Details"
    return
  }

  productDetailContainer.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-start">
      <div class="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 flex items-center justify-center min-h-[350px] md:min-h-[480px] shadow-sm">
        <img
          src=${data.thumbnail}
          alt="Essence Mascara Lash Princess"
          class="max-h-[400px] max-w-full object-contain transition-transform duration-300 hover:scale-105"
        >
      </div>
      <div class="flex flex-col">
        <div>
          <span class="inline-block text-xs font-bold text-orange-600 uppercase tracking-widest mb-3">
            ${data.category}
          </span>
        </div>
        <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight mb-4">
          ${data.title}
        </h1>
        <div class="flex items-center gap-1 mb-6">
          <div class="flex items-center" aria-label="2.6 out of 5 stars">
            <svg class="w-5 h-5 text-yellow-500 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
            <svg class="w-5 h-5 text-yellow-500 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
            <svg class="w-5 h-5 text-yellow-500 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
            <svg class="w-5 h-5 text-gray-200 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
            <svg class="w-5 h-5 text-gray-200 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          </div>
          <span class="ml-2 text-sm text-gray-500 font-medium">
            ${data.rating} (${data.reviews.length} reviews)
          </span>
        </div>
        <div class="mb-6">
          <span class="text-3xl font-bold text-gray-900">
            ₹${convertToINR(data.price)}
          </span>
        </div>
        <div class="border-t border-b border-gray-200 py-6 my-2 mb-7">
          <p class="text-gray-600 text-sm sm:text-base leading-7">
            ${data.description}
          </p>
        </div>
        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div id="cart-qty-div" class="hidden flex items-center border border-gray-200 rounded-lg bg-white w-fit overflow-hidden">
            <button
              type="button"
              id="qty-minus"
              class="p-3 text-gray-600 hover:text-orange-600 hover:bg-orange-50 transition"
              aria-label="Decrease quantity"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
              </svg>
            </button>
            <span id="qty-value" class="w-12 text-center text-sm font-semibold text-gray-900 select-none">
              ${cartItem ? cartItem.cartQuantity : 0}
            </span>
            <button
              type="button"
              id="qty-plus"
              class="p-3 text-gray-600 hover:text-orange-600 hover:bg-orange-50 transition"
              aria-label="Increase quantity"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
              </svg>
            </button>
          </div>
          <button
            type="button"
            id="add-to-cart-btn"
            class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-6 rounded-lg shadow-sm transition-colors duration-200"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
            </svg>
            <span>Add to Cart</span>
          </button>
          <button
            type="button"
            id="add-to-wishlist-btn"
            class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 border border-gray-300 text-gray-700 hover:border-orange-500 hover:text-orange-600 hover:bg-orange-50 font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
          >
            <svg id="wishlist-btn-icon" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
            </svg>
            <span id="wishlist-btn-text">Add to Wishlist</span>
          </button>
        </div>
      </div>
    </div>`

  const addToWishListBtn = document.querySelector("#add-to-wishlist-btn")
  const addToCartBtn = document.querySelector("#add-to-cart-btn")

  addToWishListBtn.addEventListener('click', (e) => {
    e.preventDefault()
    addToWishlist(data)
    updateWishListCount()
  })

  addToCartBtn.addEventListener('click', (e) => {
    e.preventDefault()
    addToCart(data)
    renderProductDetails(data)
  })

  if (cartItem) {
    console.log(cartItem["cartQuantity"])
    const cartDiv = document.querySelector("#cart-qty-div")

    
    if (cartDiv) {
        cartDiv.classList.remove("hidden")
      cartDiv.addEventListener('click', (e) => {
        const increaseCart = e.target.closest("#qty-plus")
        const decreaseCart = e.target.closest("#qty-minus")
        let quantity
        if (increaseCart) {
          quantity = cartItem['cartQuantity'] + 1
            updateCartQuantity(data.id, quantity)
        }
        if (decreaseCart) {
          quantity = cartItem['cartQuantity'] - 1
          
          if (quantity === 0) {
            removeFromCart(data.id)
          } else{
            updateCartQuantity(data.id, quantity)
          }
        }
        updateCartCount()
        renderProductDetails(data)
      })
    }
  }
}


export function initProductDetailsPage(){
    if (!productDetailContainer) return;

    loadProductDetails();
}