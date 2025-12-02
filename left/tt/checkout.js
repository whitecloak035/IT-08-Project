function completePayment(){
  localStorage.removeItem("cart"); // 결제 후 장바구니 초기화
  alert("결제가 완료되었습니다! 감사합니다 ");
  window.location.href="../index-1.html";
  return false;
}
