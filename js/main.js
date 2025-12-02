import { addToCart, renderCartItems, displayCartTotal } from "./cart.js";
import { fetchProducts, renderProducts} from "./product.js";
import { getFromLocalStorage, saveToLocalStorage, updateCartIcon } from "./utils.js";

const menuIcon = document.querySelector("#menu-icon");
const menu = document.querySelector(".navbar");

menuIcon.addEventListener("click", () => {
  menu.classList.toggle("open-menu");
});


//ürünleri  ana sayfadayken api'dan almalıyız. bunun için window.location ile taraıcı path1ini izleyip karar veririz.
document.addEventListener("DOMContentLoaded", async () => {
  //sepet verisine eriş
    let cart = getFromLocalStorage();
  //tarayıcı hangi sayfadayız bunu kontrol et.
  if (window.location.pathname.includes("cart.html")) {
    // cart sayfası
    console.log(`cart sayfa`);
    renderCartItems();
    displayCartTotal();

  } else {
    // Anasayfadayken verileri alacak
    console.log(`ana sayfa`);
      const product = await fetchProducts();
 //apiden gelen veriye bağlı olarak ekrana cart render ettik
    renderProducts(product, (event) => {
      addToCart(event, product);
    });
  }
  // sepet iconunu güncelle
  updateCartIcon(cart);
  //
});


