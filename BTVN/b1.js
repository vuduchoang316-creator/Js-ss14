const product = [
    {id: 1 , name: "Bánh Chưng" , price: 150000},
    {id: 2 , name: "Giò Lụa" , price: 180000},
    {id: 3 , name: "Cành Đào" , price: 500000},
    {id: 4 , name: "Mứt Tết" , price: 120000},
    {id: 5 , name: "Bao Lì Xì" , price: 25000},
    {id: 6 , name: "Dưa Hấu Tết" , price: 80000}
];

let ul = document.getElementById("product-list");

product.forEach((item) => {
    let div  = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `<p> Tên Sản Phẩm : ${item.name}</p> <p>Giá : ${item.price} </p>`;
    ul.appendChild(div)
});