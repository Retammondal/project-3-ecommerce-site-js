const API = "https://dummyjson.com/products?limit=0";
const CATEGORY_API = "https://dummyjson.com/products/categories";
const productsContainer = document.querySelector("#products-container")
const categoryFilters = document.querySelector("#category-filters")

// ** WHy this Function in RenderProducts --> product.category --> gives Home-Decoration --> conver to Home Decoration
function formatCategories(category) {
    return category.replace("-", " ")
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
                    ₹${(product.price * 96).toFixed(0)}
                  </span>
                </div>
                <a href="product-details.html"
                  class="mt-4 block w-full text-center bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium py-2 px-4 rounded transition">
                  View Details
                </a>
              </div>
        `
        article.innerHTML = card
        productsContainer.append(article)
    });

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
        if (category?.slug === defaultCategory){
            button.className = "px-4 py-1.5 rounded-md text-sm font-medium bg-teal-700 text-white transition"
        } else{
            button.className = "px-4 py-1.5 rounded-md text-sm font-medium bg-white text-slate-700 border border-slate-300 hover:bg-slate-100 transition"
        }
        button.type = "button"
        button.textContent = category?.name
        button.dataset.category = category?.slug
        button.dataset.url = category?.url
        categoryFilters.append(button)
    })
}

fetchProducts(API);
fetchCategories();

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