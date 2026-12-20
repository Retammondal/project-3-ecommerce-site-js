const API = "https://dummyjson.com/products?limit=0";
const CATEGORY_API = "https://dummyjson.com/products/categories";
const productsContainer = document.querySelector("#products-container")
const categoryFilters = document.querySelector("#category-filters")
const searchInput = document.querySelector("#search-input")

const productDetailContainer = document.querySelector("#product-detail-container")      // Product page

const wishlistCount = document.querySelector("#wishlist-count")                         // Wishlist Page
const wishlistContainer = document.querySelector("#wishlist-container")

const cartContainer = document.querySelector("#cart-container")                         // Cart Page

const cartCount = document.querySelector("#cart-count")

let wishListProducts = getItem("wishlist");
let cartItems = getItem("cart");

// ** WHy this Function in RenderProducts --> product.category --> gives Home-Decoration --> conver to Home Decoration
function formatCategories(category) {
  return category.replace("-", " ")
}
function convertToINR(price) {
  return (price * 97).toFixed(0)
}

// Function getItem from LocalStorage based on Key
function getItem(key) {
  return JSON.parse(localStorage.getItem(key)) || []
}
function setItem(key, data) {
  return localStorage.setItem(key, JSON.stringify(data))
}

async function fetchProducts(url) {
  productsContainer.innerHTML = "Loading..."
  try {
    const response = await fetch(url);
    const data = await response.json();
    renderProducts(data.products)
  } catch (error) {

  }
}


function renderProducts(data) {
  productsContainer.innerHTML = ""
  if (data.length > 0) {
    data.forEach(product => {
      let article = document.createElement("article")
      article.className = "bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between hover:border-slate-300 hover:shadow-sm transition"

      let card = `
              <div class="h-48 w-full flex items-center justify-center p-3 mb-4 bg-white">
                <img src=${product.thumbnail}
                  alt=${product.title} class="max-h-full max-w-full object-contain" loading="lazy">
              </div>
              <div class="flex-grow flex flex-col">
                <span class="text-xs font-semibold text-teal-700 uppercase tracking-wider mb-1">
                  ${formatCategories(product.category)}     
                </span>
                <h2 class="font-semibold text-slate-900 text-sm mb-2 line-clamp-2" title="Essence Mascara Lash Princess">
                  ${product.title}
                </h2>
                <div class="mt-auto pt-2">
                  <span class="text-lg font-bold text-slate-900">
                    ₹${convertToINR(product.price)}
                  </span>
                </div>
                <a href="product-details.html?id=${product.id}"
                  class="mt-4 block w-full text-center bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium py-2 px-4 rounded transition">
                  View Details
                </a>
              </div>
        `
      article.innerHTML = card
      productsContainer.append(article)
    });
  } else {
    productsContainer.innerHTML = "Products Not Found.."
  }


}

let allCategories = []

async function fetchCategories() {
  try {
    const response = await fetch(CATEGORY_API);
    const categories = await response.json();

    allCategories = [{ name: 'All', slug: "All", url: API }, ...categories]    // Why? to add 'All' Button
    renderCategories()
  } catch (error) {

  }
}

function renderCategories(defaultCategory = "All") {
  categoryFilters.innerHTML = ""

  allCategories.forEach(category => {
    let button = document.createElement("button")
    if (category?.slug === defaultCategory) {
      button.className = "px-4 py-1.5 rounded-md text-sm font-medium bg-teal-700 text-white transition"
    } else {
      button.className = "px-4 py-1.5 rounded-md text-sm font-medium bg-white text-slate-700 border border-slate-300 hover:bg-slate-100 transition"
    }
    button.type = "button"
    button.textContent = category?.name
    button.dataset.category = category?.slug
    button.dataset.url = category?.url
    categoryFilters.append(button)
  })
}

// * Why this step has been done?
// categoryFilters, searchInput, productContainer may be this not present in other html file
// where this same js file is linked so that there no error come that's why

if (categoryFilters) {
  categoryFilters.addEventListener('click', (e) => {
    e.stopPropagation();
    // console.log(e.target.type);             // "button" if clicked on buttons(given by us)
    if (e.target.type) {
      const text = e.target.dataset.category;
      const api_url = e.target.dataset.url
      renderCategories(text)
      fetchProducts(api_url, text)
    }
  })
}

if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    e.preventDefault();

    let value = searchInput.value
    let url = `https://dummyjson.com/products/search?q=${value}`
    fetchProducts(url)
  })
}

if (productsContainer) {
  fetchProducts(API);
  fetchCategories();
}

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
  const cartItem = cartItems.find((p) => p.id === data.id)        // * find dont' give error if no data present

  // console.log(data);
  productDetailContainer.innerHTML = ""

  if (data.message) {                 // if data not present 
    productDetailContainer.innerHTML = "Failed to load product Details"
    return
  }
  productDetailContainer.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        
        <div class="bg-white border border-slate-200 rounded-lg p-8 flex items-center justify-center min-h-[350px] md:min-h-[440px]">
          <img 
            src=${data.thumbnail} 
            alt="Essence Mascara Lash Princess" 
            class="max-h-96 max-w-full object-contain"
          >
        </div>

        <div class="flex flex-col">
          <div>
            <span class="inline-block text-xs font-semibold text-teal-700 uppercase tracking-wider mb-2">
              ${data.category}
            </span>
          </div>

          <h1 class="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight mb-3">
            ${data.title}
          </h1>

          <div class="flex items-center gap-1 mb-4">
            <div class="flex items-center" aria-label="2.6 out of 5 stars">
              <svg class="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
              <svg class="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
              <svg class="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
              <svg class="w-5 h-5 text-slate-300 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
              <svg class="w-5 h-5 text-slate-300 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            </div>
            <span class="ml-2 text-sm text-slate-500 font-medium">
              ${data.rating} (${data.reviews.length} reviews)
            </span>
          </div>

          <div class="mb-6">
            <span class="text-2xl sm:text-3xl font-bold text-slate-900">
              ₹${convertToINR(data.price)}
            </span>
          </div>

          <div class="border-t border-b border-slate-200 py-6 mb-6">
            <p class="text-slate-600 text-base leading-relaxed">
              ${data.description}
            </p>
          </div>

          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            
            <div id="cart-qty-div" class="hidden flex items-center border border-slate-300 rounded-md bg-white w-fit">
              <button 
                type="button" 
                id="qty-minus" 
                class="p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-l-md transition"
                aria-label="Decrease quantity"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
                </svg>
              </button>

              <span id="qty-value" class="w-12 text-center text-sm font-semibold text-slate-900 select-none">
                ${cartItem ? cartItem.cartQuantity : 0}
              </span>

              <button 
                type="button" 
                id="qty-plus" 
                class="p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-r-md transition"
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
              class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white font-medium py-2.5 px-6 rounded-md shadow-sm transition"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
              </svg>
              <span>Add to Cart</span>
            </button>

            <button 
              type="button" 
              id="add-to-wishlist-btn" 
              class="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 border border-teal-700 text-teal-700 hover:bg-teal-50 font-medium py-2.5 px-6 rounded-md shadow-sm transition"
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

  // * Why i add this here..b/c it's created inside this function
  addToWishListBtn.addEventListener('click', (e) => {
    e.preventDefault();

    addToWishList(data);
    // console.log(wishListProducts);
    // * After adding in wishlist we are not giving option here to remove..for remove have to remove from wishlist
    updateWishListCount();
  })

  addToCartBtn.addEventListener('click', (e) => {
    e.preventDefault();

    addToCart(data);
    renderProductDetails(data);
  })

  // Checking if product present in cart then will add Cart-buttons
  
  // cartItems = getItem('cart')
  
  if (cartItem) {
    console.log(cartItem["cartQuantity"]);

    const cartDiv = document.querySelector("#cart-qty-div")
    cartDiv.classList.remove("hidden")

    if (cartDiv) {
      cartDiv.addEventListener('click', (e) => {
        const increaseCart = e.target.closest("#qty-plus")
        const decreaseCart = e.target.closest("#qty-minus")
        if (increaseCart) {
          cartItem["cartQuantity"] = cartItem['cartQuantity'] + 1;                 // * find give reference so if we modify -- will modify original
          setItem('cart', cartItems)
          renderProductDetails(data);
        }
        if (decreaseCart) {
          if (cartItem.cartQuantity >= 1) {
            cartItem.cartQuantity -= 1
          }
          if (cartItem.cartQuantity == 0) {
            cartItems = cartItems.filter((d) => d.id !== data.id)
            cartDiv.classList.add("hidden")
            // console.log(wishListProducts);
            updateCartCount();
          }
          loadCartDetails();
          setItem("cart", cartItems)
          renderProductDetails(data);
        }
      })
    }
  }

}
if (productDetailContainer) {
  loadProductDetails();
}

function updateWishListCount() {
  wishlistCount.textContent = wishListProducts.length
}
updateWishListCount();

function addToWishList(data) {
  // wishListProducts.push(data);
  // But on Refresh it will keep on generating new...store in local storage
  wishListProducts = getItem("wishlist")
  const existOrNot = wishListProducts.some(p => p.id === data.id)
  if (!existOrNot) {
    wishListProducts = [data, ...wishListProducts]
    setItem('wishlist', wishListProducts)           // setting Item to localStorage
  }
}



function updateCartCount() {
  cartCount.textContent = cartItems.length
}
updateCartCount()


function loadWishListPage() {
  wishlistContainer.innerHTML = ""
  const outerdiv = document.createElement("div")
  if (wishListProducts.length > 0) {
    outerdiv.classList = "bg-white border border-slate-200 rounded-lg divide-y divide-slate-200 overflow-hidden shadow-sm"
  } else {
    outerdiv.classList = "bg-white border border-slate-200 rounded-lg p-12 text-center max-w-md mx-auto my-8"
    outerdiv.innerHTML = `
        <div class="w-16 h-16 mx-auto mb-4 text-slate-300 flex items-center justify-center">
          <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
          </svg>
        </div>
        <h2 class="text-xl font-semibold text-slate-800 mb-2">Your wishlist is empty</h2>
        <p class="text-slate-500 text-sm mb-6">Looks like you haven't saved any products to your wishlist yet.</p>
        <a href="index.html" class="inline-flex items-center justify-center bg-teal-700 hover:bg-teal-800 text-white font-medium px-6 py-2.5 rounded-md transition text-sm">
          Start Shopping
        </a>
      `
  }
  console.log(wishListProducts);
  wishListProducts.forEach((p) => {
    const innerdiv = document.createElement('div')
    const card = `
          <div class="p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-between">
            <div class="flex items-center gap-4 w-full sm:w-auto flex-1 min-w-0">
              <div class="w-16 h-16 sm:w-20 sm:h-20 bg-white border border-slate-200 rounded p-1.5 flex items-center justify-center shrink-0">
                <img 
                  src="${p.thumbnail}" 
                  alt="${p.title}" 
                  class="max-h-full max-w-full object-contain"
                >
              </div>
              <div class="min-w-0 flex-1">
                <a 
                  href="product-details.html?id=${p.id}"
                  class="text-sm font-semibold text-slate-900 hover:text-teal-700 line-clamp-2 transition" 
                  title="Nike Air Jordan 1 Red And Black"
                >
                  ${p.title}
                </a>
                <p class="text-sm font-bold text-slate-900 mt-1">₹${convertToINR(p.price)}</p>
              </div>
            </div>
            <div class="flex items-center gap-3 w-full sm:w-auto shrink-0 justify-end">
              <button 
                type="button" 
                data-id=${p.id}
                class="wishlist-add-cart-btn inline-flex items-center justify-center gap-1.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium py-2 px-4 rounded transition shadow-sm"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                </svg>
                <span>Add to Cart</span>
              </button>
              <button 
                type="button" 
                data-id="${p.id}"
                class="wishlist-remove-btn inline-flex items-center justify-center gap-1.5 text-slate-500 hover:text-red-600 border border-slate-300 hover:border-red-300 text-sm font-medium py-2 px-3 rounded transition"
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

if (wishlistContainer) {
  loadWishListPage()
}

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
      wishListProducts = wishListProducts.filter((p) => p.id !== prodId)
      setItem("wishlist", wishListProducts)
      // console.log(wishListProducts);
      updateWishListCount();
      loadWishListPage()
    }

    if (addCartButton) {
      const prodId = Number(addCartButton.dataset.id);
      const prodData = wishListProducts.find((p) => p.id === prodId)
      addToCart(prodData)

    }

  })
}

function addToCart(data) {
  if (cartItems.length) {
    const isExist = cartItems.some((p) => p.id === data.id)
    if (!isExist) {
      data = { cartQuantity: 1, ...data }
      cartItems = [data, ...cartItems]
      setItem('cart', cartItems)
    }
  } else {
    data = { cartQuantity: 1, ...data }
    cartItems = [data]
    setItem('cart', [data])
  }
  console.log(cartItems);
  updateCartCount();
}

function loadCartDetails() {
  if (!cartContainer) {                // prematurely return so that doesn't run for other cases
    return;
  }
  const productCart = document.querySelector("#product-cart-container")
  const emptyCart = document.querySelector("#empty-cart-container")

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

  innerDiv1.classList = "lg:col-span-2 bg-white border border-slate-200 rounded-lg divide-y divide-slate-200 overflow-hidden shadow-sm"
  innerDiv2.classList = "bg-white border border-slate-200 rounded-lg p-6 shadow-sm sticky top-24"

  let cartTotal = 0

  cartItems.forEach((p) => {
    const div = document.createElement("div");
    // div.textContent = ""
    cartTotal = cartTotal + Number(convertToINR(p.price * p.cartQuantity))
    const card = `
          <div class="p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-between">
            <div class="flex items-center gap-4 w-full sm:w-auto flex-1 min-w-0">
              <div
                class="w-16 h-16 sm:w-20 sm:h-20 bg-white border border-slate-200 rounded p-1.5 flex items-center justify-center shrink-0">
                <img src=${p.thumbnail}
                  alt=${p.title} class="max-h-full max-w-full object-contain">
              </div>
              <div class="min-w-0 flex-1">
                <a href="/product-details.html?id=${p.id}"
                  class="text-sm font-semibold text-slate-900 hover:text-teal-700 line-clamp-2 transition"
                  title="Essence Mascara Lash Princess">
                  ${p.title}
                </a>
                <p class="text-xs text-slate-500 mt-1">₹${convertToINR(p.price)} each</p>
              </div>
            </div>
            <div class="flex items-center justify-between sm:justify-end gap-4 sm:gap-6 w-full sm:w-auto shrink-0">
              <div class="flex items-center border border-slate-300 rounded bg-white">
                <button type="button"
                  class="cart-qty-minus p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-l transition"
                  aria-label="Decrease quantity">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
                  </svg>
                </button>
                <span class="w-8 text-center text-xs font-semibold text-slate-800 select-none">${p.cartQuantity}</span>
                <button type="button"
                  class="cart-qty-plus p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-r transition"
                  aria-label="Increase quantity">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                  </svg>
                </button>
              </div>
              <div class="w-20 text-right">
                <span class="text-sm font-bold text-slate-900">₹${convertToINR(p.price * p.cartQuantity)}</span>
              </div>
              <button type="button"
                class="cart-wishlist-btn text-slate-400 hover:text-teal-700 p-1.5 rounded transition"
                title="Add to Wishlist" aria-label="Add to Wishlist">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z">
                  </path>
                </svg>
              </button>
              <button type="button" class="cart-remove-btn text-slate-400 hover:text-red-600 p-1.5 rounded transition"
                title="Remove from cart" aria-label="Remove item">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16">
                  </path>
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
        cartItems = cartItems.filter((d) => d.id !== p.id)
        setItem("cart", cartItems)
        // console.log(wishListProducts);
        updateCartCount();
        loadCartDetails();
      }
      if (cartWishlistBtn) {
        addToWishList(p);
        updateCartCount();
      }
      if (increaseCart) {
        p.cartQuantity += 1;
        loadCartDetails();
      }
      if (decreaseCart) {
        if (p.cartQuantity >= 1) {
          p.cartQuantity -= 1
        }
        if (p.cartQuantity == 0) {
          cartItems = cartItems.filter((d) => d.id !== p.id)
          setItem("cart", cartItems)
          // console.log(wishListProducts);
          updateCartCount();
        }
        loadCartDetails();
      }
      setItem("cart", cartItems)
    })

  })

  innerDiv2.innerHTML = `
          <h2 class="text-lg font-bold text-slate-900 mb-4 pb-3 border-b border-slate-200">
            Order Summary
          </h2>

          <div class="flex items-center justify-between text-base font-semibold text-slate-900 mb-6">
            <span>Total Amount</span>
            <span class="text-xl font-bold text-teal-700">₹${cartTotal}</span>
          </div>

          <button type="button" id="checkout-btn"
            class="w-full bg-teal-700 hover:bg-teal-800 text-white font-medium py-3 px-4 rounded-md shadow-sm transition text-center">
            Proceed to Checkout
          </button>`

  productCart.append(innerDiv1)
  productCart.append(innerDiv2)



}
loadCartDetails()

document.querySelectorAll

if (cartContainer) {

}