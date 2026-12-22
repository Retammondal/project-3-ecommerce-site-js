
const API = "https://dummyjson.com/products?limit=0";
const CATEGORY_API = "https://dummyjson.com/products/categories";


// Fetching All Products
export async function fetchProducts(url = API) {
  try {
    const response = await fetch(url);
    if (!response.ok){
        throw new Error(`HTTP Error :, ${response.status}`)
    }
    const products = await response.json();
    return products
} catch (error) {
    console.error("Failed to Fetch Products :", error)
    throw error
  }
}


// Fetching all Categories
export async function fetchCategories() {
  try {
    const response = await fetch(CATEGORY_API);
    if (!response.ok){
        throw new Error(`HTTP Error :, ${response.status}`)
    }
    const categories = await response.json();
    return categories
  } catch (error) {
    console.error("Failed to Fetch Categories :", error)
    throw error
  }
}