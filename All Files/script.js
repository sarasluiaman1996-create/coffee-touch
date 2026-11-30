document.addEventListener("submit", function(event) {
  event.preventDefault();

  const form = event.target;

  if (form.closest("#signup")) {
    alert("تم إدخال بيانات إنشاء الحساب بنجاح! (واجهة تجريبية)");
  } else if (form.closest("#login")) {
    alert("تم إدخال بيانات تسجيل الدخول! (واجهة تجريبية)");
  }
});