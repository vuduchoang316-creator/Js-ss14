const product = [
    {id: 1 , name: "Bánh Chưng" , price: 150000},
    {id: 2 , name: "Giò Lụa" , price: 180000},
    {id: 3 , name: "Cành Đào" , price: 500000},
    {id: 4 , name: "Mứt Tết" , price: 120000},
    {id: 5 , name: "Bao Lì Xì" , price: 25000},
    {id: 6 , name: "Dưa Hấu Tết" , price: 80000}
];

const renderProduct = () =>  {
    let listProduct = document.getElementById("product-list");
    listProduct.innerHTML = "";
    product.forEach((p) => {

        let li = document.createElement("li");
        li.innerHTML = `
         <div style = " padding : 20px">
            Tên Sp:${p.name} - Giá sản phẩm ${p.price.toLocaleString("vi-VN")}VND
        <button class="edit-price-btn" style = "margin-left : 20px" onclick = "updatePrice(${p.id})">Sửa giá</button>
        </div>`;
        listProduct.appendChild(li);
    });
};
renderProduct();

const updatePrice = (idProduct) => {
    let index = product.findIndex((p) => {
        return idProduct === p.id;
    });
    let newPrice = +prompt("Nhập giá tiền cần sửa cho sản phẩm");
    product[index].price = newPrice.toLocaleString("vi-VN");
    
    renderProduct();
}