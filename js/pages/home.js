import { fetchProducts, fetchCategories } from "../services/api.js"
import { formatCategories, convertToINR } from "../utils/helpers.js"

const API = "https://dummyjson.com/products?limit=0";

const productsContainer = document.querySelector("#products-container")         // container holding the Products catalogue in Home Page
const searchInput = document.querySelector("#search-input")                     // Search Input
const categoryFilters = document.querySelector("#category-filters")             // Category Container
let allCategories = []

async function loadHomeProducts(url = API) {
    productsContainer.innerHTML = `
        <div class="col-span-full flex flex-col items-center justify-center py-16">
            <div class="w-10 h-10 border-4 border-orange-100 border-t-orange-600 rounded-full animate-spin"></div>

            <p class="mt-5 text-sm font-medium text-gray-600">
                Loading products...
            </p>

            <p class="mt-1 text-xs text-gray-400">
                Please wait while we fetch the latest products.
            </p>
        </div>
    `
    const data = await fetchProducts(url)
    renderProducts(data.products)
}
async function loadCategories() {
    const data = await fetchCategories();
    allCategories = [
        { name: "All", slug: "All", url: API },                                 // This is for loading all Categories
        ...data
    ]
    // console.log(allCategories);
    renderCategories()
}


function renderProducts(data) {
    productsContainer.innerHTML = ""
    if (data.length > 0) {
        data.forEach(product => {
            let article = document.createElement("article")
            article.className = "group bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col hover:shadow-md hover:border-gray-300 transition-all duration-200"

            let card = `
                <!-- Product Image -->
                <div class="relative h-56 bg-gray-50 flex items-center justify-center p-5 overflow-hidden">
                  <img
                    src="${product.thumbnail}"
                    alt="${product.title}"
                    class="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  >
                  <button
                    type="button"
                    class="product-wishlist-btn absolute top-3 right-3 w-9 h-9 bg-white rounded-full shadow-sm border border-gray-200 flex items-center justify-center text-gray-500 hover:text-red-500 hover:border-red-200 transition"
                    data-product-id="${product.id}"
                    aria-label="Add to wishlist"
                    title="Add to wishlist"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>
                    </svg>
                  </button>
                </div>

                <!-- Product Information -->
                <div class="flex flex-col flex-grow p-4">
                  <!-- Category -->
                  <span class="text-xs font-medium text-orange-600 uppercase tracking-wide mb-2">
                    ${formatCategories(product.category)}
                  </span>
                  <!-- Product Title -->
                  <h2
                    class="text-sm font-semibold text-gray-800 leading-5 line-clamp-2 min-h-10"
                    title="${product.title}"
                  >
                    ${product.title}
                  </h2>
                  <!-- Rating -->
                  <div class="flex items-center gap-2 mt-3">
                    <span class="text-amber-500 text-sm">★</span>
                    <span class="text-sm font-medium text-gray-700">
                      ${product.rating}
                    </span>
                    <span class="text-xs text-gray-400">
                      Customer rating
                    </span>
                  </div>
                  <!-- Price -->
                  <div class="mt-4 pt-3 border-t border-gray-100">
                    <span class="text-xl font-bold text-gray-900">
                      ₹${convertToINR(product.price)}
                    </span>
                  </div>
                  <!-- View Details -->
                  <a
                    href="product-details.html?id=${product.id}"
                    class="mt-4 block w-full text-center bg-[#20242C] hover:bg-orange-600 text-white text-sm font-medium py-2.5 px-4 rounded-lg transition-colors duration-200"
                  >
                    View Details
                  </a>
                </div>
              `

            article.innerHTML = card
            productsContainer.append(article)
        });
    } else {
        productsContainer.innerHTML = `
            <div class="col-span-full flex flex-col items-center justify-center py-16 px-4 text-center">
                <div class="w-16 h-16 flex items-center justify-center rounded-full bg-orange-50 text-orange-600 mb-5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30"
                        viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="m21 21-4.3-4.3"/>
                        <path d="M8 11h6"/>
                    </svg>
                </div>

                <h3 class="text-lg font-semibold text-gray-800 mb-2">
                    No products found
                </h3>

                <p class="text-sm text-gray-500 max-w-sm">
                    We couldn't find any products matching your search.
                    Try another keyword or explore different categories.
                </p>
            </div>
        `
    }


}

function renderCategories(currentCategory = "All") {
    categoryFilters.innerHTML = ""

    allCategories.forEach(category => {
        let button = document.createElement("button")
        const isActive = (category?.slug === currentCategory)
        button.className = isActive
            ? "px-4 py-2 rounded-lg text-sm font-medium bg-orange-600 text-white border border-orange-600 shadow-sm transition-colors duration-200 whitespace-nowrap"
            : "px-4 py-2 rounded-lg text-sm font-medium bg-white text-gray-600 border border-gray-200 hover:border-orange-400 hover:text-orange-600 transition-colors duration-200 whitespace-nowrap"

        button.type = "button"
        button.textContent = category?.name
        button.dataset.category = category?.slug
        button.dataset.url = category?.url
        categoryFilters.append(button)
    })
}



export function initHomePage(){
  // * Why this step has been done?
  // categoryFilters, searchInput, productContainer may be this not present in other html file
  // where this same js file is linked so that there no error come that's why

  if (!productsContainer) return;
  if (!categoryFilters) return;
  if (!searchInput) return;

  loadHomeProducts();
  loadCategories();

  categoryFilters.addEventListener('click', (e) => {
    e.stopPropagation();

    const button = e.target.closest("button")
    if (!button) return;

    const text = button.dataset.category;
    const api_url = button.dataset.url

    renderCategories(text)
    loadHomeProducts(api_url)

  })

  searchInput.addEventListener('input', (e) => {
    e.preventDefault();

    let value = searchInput.value
    let url = `https://dummyjson.com/products/search?q=${value}`
    loadHomeProducts(url)
  })
}

async function loadProductDetails() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const url = `https://dummyjson.com/products/${id}`

    productDetailContainer.innerHTML = "Loading..."
    try {
        const response = await fetch(url);
        const data = await response.json();
        loadHomeProducts(data)
    } catch (error) {

    }
}