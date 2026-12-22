import {
  updateCartCount,
  updateWishListCount
} from "./ui/header.js"
import { initHomePage } from "./pages/home.js";
import { initProductDetailsPage } from './pages/productDetails.js'
import { initCartPage } from "./pages/cartPage.js";
import { initWishListPage } from "./pages/wishListPage.js";

initHomePage();
initProductDetailsPage();
initCartPage();
initWishListPage();

updateCartCount();
updateWishListCount();

