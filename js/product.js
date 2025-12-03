import { getFromLocalStorage } from "./utils.js";

//ürünleri apiden alan fonksiyon
export const fetchProducts = async () => {
  try {
    const response = await fetch("db.json");
    //eğer hata yoksa veriyi dönüştür
    if (!response.ok) {
      throw new Error("yanlış urldesin");
    }
    return await response.json();
  } catch (error) {
    console.log(`hata: ${error}`);
    return [];
  }
};

//ürünleri render eden fonksiyon

export const renderProducts = (products, addToCartCallback) => {
  //ürünlerin render edileceği kapsamı htmlden çekme
  const productList = document.querySelector("#product-list");
  //Product List'in içeriğini belirler.
  productList.innerHTML = products
    .map(
      (product) =>
        //bu fonksiyona parametre olarak verilen datayı dön ve her data için  html oluştur.
        `
   <div class="product">
           <img src="${product.image}"
           class="product-img"/>
           <div class="product-info">
            <h2 class="product-title">${product.title}</h2>
            <p class="product-price">$${product.price}</p>
            <a  class="add-to-cart" data-id="${product.id}">Add to cart</a>
           </div>
        </div> 
  `
    )
    .join("");
  // join products bir dizi. dizi elemanları ',' ayrılır. biz burada elemanları boşluk ile ayırmasını sağladık.

  //add to cart butonlarını seç

  const addToCartButtons = document.getElementsByClassName("add-to-cart");
  //her biri butonu seç
  for (let i = 0; i < addToCartButtons.length; i++) {
    //button collection ı içerisinden her buttona eriş
    const addToCartButton = addToCartButtons[i];
    //erişilen her butona olay izleycisi ekle. bu olay izleyici dışardan verilecek
    addToCartButton.addEventListener("click", addToCartCallback);
  }

  //! sepete eklenen kıyafetlerin sayfa yenilendiğinde localstoragedan alınan verilerle add to cart yazması yerine eklenmiş olanların added yazılması sağlanmıştır.
  let cart = getFromLocalStorage();
  console.log(cart[0].id)
  const added = document.querySelectorAll(".add-to-cart");
  console.log(added)
  added.forEach((item) => {
    const itemId =  parseInt(item.dataset.id);
    for(let i=0 ; i<cart.length; i++){
        const cartId =cart[i].id
       if(cartId == itemId){
        item.innerHTML="Added"
       }
    }
  });
};
