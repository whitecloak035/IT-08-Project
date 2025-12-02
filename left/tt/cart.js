
function renderCart(){
  const cartContainer = document.getElementById("cart");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if(cart.length===0){
    cartContainer.innerHTML = "<p>장바구니가 비어 있습니다.</p>";
    return;
  }
  let html = '';
  cart.forEach((item,index)=>{
    html += `<div class="cart-item">
      <img src="${item.image}" alt="">
      <div class="item-info">
        <strong>${item.name}</strong><br>
        <span>${item.price.toLocaleString()}원</span><br>
        <span class="quantity">수량: 
          <button class="qty-btn" onclick="changeQty(${index},-1)">-</button>
          ${item.quantity}
          <button class="qty-btn" onclick="changeQty(${index},1)">+</button>
        </span>
      </div>
    </div>`;
  });
  const total = cart.reduce((sum,i)=>sum+i.price*i.quantity,0);
  html += `<div class="total">총 금액: ${total.toLocaleString()}원</div>
           <a href="checkout.html" class="checkout-btn">결제하기</a>
           <a href="index-1.html" class="back-btn">← 쇼핑 계속하기</a>`;
  cartContainer.innerHTML = html;
}
function changeQty(index,delta){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[index].quantity += delta;
  if(cart[index].quantity<1) cart.splice(index,1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}
renderCart();
