// localstorage a ekleme yapacak fonksiyon

export const  saveToLocalStorage = (cart) => {
 localStorage.setItem("cart", JSON.stringify(cart));
};

//localstoragedan verileri alan fonksiyon
export const getFromLocalStorage = () => {
const data =   localStorage.getItem("cart");
//eğer data varsa bunu json'a çevrilir, yoksa boş bir dizi dönüştür ve bunu return et ama eğer yoksa bunun yerine [] boş dizin return et.
return data ? JSON.parse(data) : [];
};

//sepet toplamını bulan fonksiyon

export const  calculateCartTotal = (cart) => {
    return cart.reduce((sum, item)=> sum+item.price*item.quantity,0);

    // sum biriken miktar item iseaktif eleman  
};

//! reduce metodu bir dizideki tüm elemanların üzerinden bir işlem gerçekleştirerek bir değer döndürür. ilk parametre olarak bir  callback function ister. ikinci değer olaraksa bir başlangıç değeri ister.

//sepet iconuna güncelleyen fonksiyon
export const updateCartIcon = (cart)=>{
// sepet iconuna ve quantity değerine eriş
const cartIcon = document.querySelector("#cart-icon");
const i = document.querySelector(".bxs-shopping-bag");
//sepetteki toplam ürün sayısına eriş
 
let totalQuantity = cart.reduce((sum,item)=>{
  return  sum+ item.quantity;
}, 0);


//sepet iconunun yanındaki quantity değerini güncelle
  i.setAttribute("data-quantity", totalQuantity)


};