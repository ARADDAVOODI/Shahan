const form = document.getElementById('.form')
const name = document.getElementById('.name')
const phone = document.getElementById('.phone')

form.addEventListener('submit', function () {
    if(name.value.trim() === '' || phone.value.trim() ===''){
        alert('complete info')
    }
})