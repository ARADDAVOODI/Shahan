const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    if (
        nameInput.value.trim() === "" ||
        phoneInput.value.trim() === "" ||
        emailInput.value.trim() === ""
    ) {
        alert("لطفاً تمام اطلاعات را وارد کنید.");
        return;
    }

    alert("ثبت نام با موفقیت انجام شد ✅");

    form.reset();

});
