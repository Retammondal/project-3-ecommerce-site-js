import { getWishlistItems, removeFromWishlist } from "../features/wishlist.js";
import { addToCart } from "../features/cart.js";
import { convertToINR } from "../utils/helpers.js";
import { updateCartCount, updateWishListCount } from "../ui/header.js";


const wishlistContainer = document.querySelector("#wishlist-container")

function loadWishListPage() {
    wishlistContainer.innerHTML = ""
    const outerdiv = document.createElement("div")
    const wishListProducts = getWishlistItems();
    if (wishListProducts.length > 0) {
        outerdiv.classList = "bg-white border border-gray-200 rounded-2xl divide-y divide-gray-100 overflow-hidden shadow-sm"
    } else {
        outerdiv.classList = "bg-white border border-gray-200 rounded-2xl p-10 sm:p-12 text-center max-w-md mx-auto my-10 shadow-sm"
        outerdiv.innerHTML = `
      <div class="w-16 h-16 mx-auto mb-5 text-orange-200 bg-orange-50 rounded-full flex items-center justify-center">
        <svg class="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
        </svg>
      </div>
      <h2 class="text-xl font-semibold text-gray-900 mb-2">Your wishlist is empty</h2>
      <p class="text-gray-500 text-sm mb-6 leading-relaxed">Looks like you haven't saved any products to your wishlist yet.</p>
      <a href="index.html" class="inline-flex items-center justify-center bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors duration-200 text-sm shadow-sm">
        Start Shopping
      </a>
    `
    }
    console.log(wishListProducts)
    wishListProducts.forEach((p) => {
        const innerdiv = document.createElement('div')
        const card = `
      <div class="p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-between">
        <div class="flex items-center gap-4 w-full sm:w-auto flex-1 min-w-0">
          <div class="w-20 h-20 sm:w-24 sm:h-24 bg-gray-50 border border-gray-200 rounded-xl p-2 flex items-center justify-center shrink-0">
            <img 
              src="${p.thumbnail}" 
              alt="${p.title}" 
              class="max-h-full max-w-full object-contain"
            >
          </div>
          <div class="min-w-0 flex-1">
            <a 
              href="product-details.html?id=${p.id}"
              class="text-sm sm:text-base font-semibold text-gray-900 hover:text-orange-600 line-clamp-2 transition-colors duration-200" 
              title="${p.title}"
            >
              ${p.title}
            </a>
            <p class="text-base font-bold text-gray-900 mt-2">₹${convertToINR(p.price)}</p>
          </div>
        </div>
        <div class="flex items-center gap-3 w-full sm:w-auto shrink-0 justify-end">
          <button 
            type="button" 
            data-id="${p.id}"
            class="wishlist-add-cart-btn inline-flex items-center justify-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors duration-200 shadow-sm"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
            </svg>
            <span>Add to Cart</span>
          </button>
          <button 
            type="button" 
            data-id="${p.id}"
            class="wishlist-remove-btn inline-flex items-center justify-center gap-1.5 text-gray-500 hover:text-red-600 border border-gray-200 hover:border-red-300 hover:bg-red-50 text-sm font-medium py-2.5 px-3 rounded-lg transition-colors duration-200"
            title="Remove from Wishlist"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
            </svg>
            <span>Remove from Wishlist</span>
          </button>
        </div>
      </div>`
        innerdiv.innerHTML = card
        outerdiv.append(innerdiv)
    })
    wishlistContainer.append(outerdiv)
}




export function initWishListPage() {
    if (!wishlistContainer) return;
    
    loadWishListPage()

    // * Remove from Wishlist
    // Event Delegation
    if (wishlistContainer) {
        wishlistContainer.addEventListener('click', (e) => {
            const removeButton = e.target.closest(".wishlist-remove-btn")
            const addCartButton = e.target.closest(".wishlist-add-cart-btn")
            // console.log(prodId);
            // console.log(e.target.closest(".wishlist-remove-btn"));
            if (removeButton) {
                const prodId = Number(removeButton.dataset.id);

                removeFromWishlist(prodId);
                updateWishListCount();
                loadWishListPage();
            }

            if (addCartButton) {
                const prodId = Number(addCartButton.dataset.id);
                const prodData = getWishlistItems().find((p) => p.id === prodId)

                if (prodData) {
                    addToCart(prodData);
                    updateCartCount()
                }

            }

        })
    }
}