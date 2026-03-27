let name = document.getElementById("create").innerHTML;
let price = document.getElementById("read");
let quantity = document.getElementById("update");
function productCreate(name, price, quantity){
    if (Name ===""|| price ===""|| quantity ===""){
        alert("Vui lòng nhập tên sản phẩm");
        return;
    }
    if (isNaN(price)|| isNaN(quantity)){
        alert("Giá phải là số dương lớn hơn 0");
        return;
    }
    if (isNaN(price) <=0 ||isNaN ()){
        alert("Tồn kho phải là số nguyên lớn hơn hoặc bằng 0");
        return;
    }
}
function productCreate(id,name,price,update){
if(!Validate){
}  
}
let product = {
    id:id,
    name:name,
    price:price,
    update:update,
}
product.push(product);
function renderProducts(){
    let productlist = document.getElementById("productlist");
    productlist.innerHTML = "";
}