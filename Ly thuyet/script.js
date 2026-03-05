  // Dom 
        console.log({document});

// Element
// Art
// Text
 
// Element : Là các thẻ 

// cắch truy xuất 
// - Cách lấy các thẻ trong js 
// Tìm kiếm bằng ID
let itemElement = document.getElementById("item_01");
    console.log(itemElement);
let ulElememt = document.getElementById("list");
  console.log(ulElememt);

// tìm kiếm theo class
let listItemElemt =  document.getElementsByClassName("item");

console.log(listItemElemt);

Array.from(listItemElemt).forEach((element) => {

    console.log(element.innerText);
    
});

//Lấy các thẻ theo tên 

let listDivElement = document.getElementsByTagName("div");

console.log(listDivElement);


// QuerySelector 
let firstElement = document.querySelector("#item_01");
console.log(firstElement);

let listItem = document.querySelectorAll(".item");
console.log(listItem);


// Các thuộc tính cơ bản 

let listElements = document.getElementById("list");

console.log(listElements.innerText);// Hiển thị ra nội dụng,xóa khoảng trắng thừa
console.log(listElements.innerHTML);// Hiển thị ra các thẻ , thuộc tính
console.log(listElements.textContent);// Hiển thị tất cả bao gồm hidden text và khoảng trắng


let itemChangeElement = document.getElementById("item_01");
 itemChangeElement.innerText = "Đánh nhau";

console.log(itemChangeElement.classList);

itemChangeElement.classList.add("delete");
itemChangeElement.classList.remove("item");
itemChangeElement.classList.contains("item");
itemChangeElement.classList.toggle("item");


itemChangeElement.style.color = "blue";

itemChangeElement.parentElement.lastElementChild;

