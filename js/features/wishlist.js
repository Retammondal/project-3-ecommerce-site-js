import { getItem, setItem } from "../storage/storage.js"

let wishlistItems = getItem("wishlist")

export function getWishlistItems() {
    return wishlistItems
}

export function addToWishlist(item_data) {
    const isExist = wishlistItems.some((p) => p.id === item_data.id)
    if (!isExist) {                                                 // if doesn't exist it will add; some will also work if wishlistItems is []
        wishlistItems = [item_data, ...wishlistItems]
    } 
    setItem('wishlist', wishlistItems)
}

export function removeFromWishlist(product_id) {
    wishlistItems = wishlistItems.filter(p => p.id !== product_id)
    setItem("wishlist", wishlistItems)
}