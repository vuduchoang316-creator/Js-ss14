console.log("Hello wordl");
let listAction = [
    { id: 0, name: "Chơi game", isDone: true },
    { id: 1, name: "Xem phim", isDone: true },
    { id: 2, name: "Nghe nhạc", isDone: true },
];
let idUpdate;
//CRUD

// Read : để dữ liệu tên công việc ra giao diện html
const renderData = () => {
    
    let ul = document.getElementById("active");
    //Xóa dữ liệu cũ 
    ul.innerHTML = "";

    listAction.forEach((item) => {
        let itemElement = document.createElement("li");// Tạo một thẻ mới
        itemElement.innerText = item.name; // Thêm nội dung
        itemElement.innerHTML = `<div style = "padding : 20px " >
        ${item.name}
        <button onclick = "handleUpdateTodo(${item.id})">Chỉnh sửa</button>
        <button onclick = "handleDeleteTodo(${item.id})">Xóa</button>
        </div>`
        ul.appendChild(itemElement); // Thêm vào DOM
    });
};
renderData();

//Create

const handleAddTodo = () => {
    let inputElement = document.getElementById("input_todo");
        let newName = inputElement.value; 
    

    let newTodo = {
        id : Date.now(),
        name : newName,
        idDone : false
    }
    listAction.push(newTodo);
    renderData();
    
};

// Events sự kiện 
let buttonAddElemt = document.getElementById("button");

buttonAddElemt.addEventListener("click"  , handleAddTodo);

let inputElement = document.getElementById("input_todo");

    inputElement.addEventListener("keydown" , (e)=> {
        if(e.key == "Enter"){
            handleAddTodo();
        }
    });

// Update 
// Truyền ID trực tiếp là đối số:
let buttonUpdateElement = document.getElementById("update");

const handleUpdateTodo = (idTodo) => {
    let todo = listAction.find((todo) => todo.id === idTodo);
    inputElement.value = todo.name;
    buttonAddElemt.style.display = "none";
    buttonUpdateElement.style.display="inline";
    inputElement.focus();  
    idUpdate = idTodo;
};
const handleChangeDataUpdate = () => {
    let newNameTodo = inputElement.value;
    let index = listAction.findIndex((todo) => {
        return todo.id === idUpdate;
    });
    listAction[index].name = newNameTodo;
    renderData();
    inputElement.value = "";
    buttonAddElemt.style.display = "inline";
    buttonUpdateElement.style.display="none";
};
buttonUpdateElement.addEventListener("click",handleChangeDataUpdate);

const handleDeleteTodo = (idTodo2) => {
    
    let indexTodo = listAction.findIndex((item) => {
        return item.id == idTodo2;
    });
    listAction.splice(indexTodo,1);
    renderData();

};  
