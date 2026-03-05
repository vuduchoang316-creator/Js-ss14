const product = [
    { id: 1, name: "Bánh Chưng", price: 150000 },
    { id: 2, name: "Giò Lụa", price: 180000 },
    { id: 3, name: "Cành Đào", price: 500000 },
    { id: 4, name: "Mứt Tết", price: 120000 },
    { id: 5, name: "Bao Lì Xì", price: 25000 },
    { id: 6, name: "Dưa Hấu Tết", price: 80000 }
];
const renderProduct = () => {
    let listProduct = document.getElementById("product-list");
    listProduct.innerHTML = "";
    product.forEach((p) => {
        let li = document.createElement("li");
        li.innerHTML = `Tên sp :${p.name} - Giá: ${p.price} <button class = "delete-btn" onclick = "deleteElement(${p.id})" style = "margin-left:70px"> Xóa</button>`;
        listProduct.appendChild(li);
    });
};
renderProduct();
const deleteElement = (idProduct) => {
    let indexProduct = product.findIndex((p) => idProduct === p.id);
    let result = confirm("Bạn có muốn xóa sản phẩm này ?");
    if (result) {
        product.splice(indexProduct, 1);
        renderProduct();
    }
};

