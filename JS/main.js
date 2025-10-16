var productName = document.getElementById("productName")
var productPrice = document.getElementById("productPrice")
var productList = []

function addProduct() {
    var product = {
        name: productName.value,
        price: productPrice.value
    }
    productList.push(product);
    console.log(productList);

}