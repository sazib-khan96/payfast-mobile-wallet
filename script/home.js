// ================toggle function===================
function formToggle(id) {
  const forms = document.getElementsByClassName("form");
  for (let form of forms) {
    form.style.display = "none";
  }
  document.getElementById(id).style.display = "block";
}

// =============active color toggle function===================
function toggleColor(id) {
  const colorToggle = document.getElementsByClassName("toggle_item");
  for (let colorBtn of colorToggle) {
    colorBtn.classList.remove("remove");
    colorBtn.classList.remove("active");
  }
  document.getElementById(id).classList.add("active");
}

//============ active color toggle listener ============

document.getElementById("add_money_btn").addEventListener("click", function () {
  toggleColor("add_money_btn");
});

document.getElementById("cash_out_btn").addEventListener("click", function () {
  toggleColor("cash_out_btn");
});

document.getElementById("Recharge_btn").addEventListener("click", function () {
  toggleColor("Recharge_btn");
});

document.getElementById("Pay_Bill_btn").addEventListener("click", function () {
  toggleColor("Pay_Bill_btn");
});

document.getElementById("Get_Bonus_btn").addEventListener("click", function () {
  toggleColor("Get_Bonus_btn");
});

document.getElementById("Hostory_btn").addEventListener("click", function () {
  toggleColor("Hostory_btn");
});

// log Out button function and listener ================
document.getElementById("log_out_btn").addEventListener("click", function () {
  window.location.href = "index.html";
});

// ==========all form listener ==============
document.getElementById("add_money_btn").addEventListener("click", function () {
  formToggle("add-money");
});

document.getElementById("cash_out_btn").addEventListener("click", function () {
  formToggle("cash-out-form");
});
document.getElementById("Pay_Bill_btn").addEventListener("click", function () {
  formToggle("Pay Bill-form");
});

document.getElementById("Get_Bonus_btn").addEventListener("click", function () {
  formToggle("bonus-form");
});
