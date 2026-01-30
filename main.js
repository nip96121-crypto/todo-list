
const todoForm = document.getElementById("form");
const todoInput = document.getElementById("input");
const todoList = document.getElementById("list");


function renderTodo(e) {
    e.preventDefault();

    const newList = document.createElement("li");
    const inputValue = todoInput.value.trim();
    
    if(inputValue === ""){
        alert("Iltimos malumot kriting");
    }else{
        
        newList.className = "mt-[15px] bg-white rounded p-[10px] flex justify-between items-center shadow-md shadow-blue-500";
        
        newList.innerHTML =
            `
        <div class="flex items-center gap-2">
        
        <input class="check" type="checkbox"/>
        <h2 class="text-black text">${inputValue}</h2>
        
        </div>
        
        <div class="flex items-center gap-2">
        <button class="btn btn-warning edit">Edit</button>
        <button class="btn btn-error delete">Delete</button>
        </div>
        
        `


        const check = newList.querySelector(".check");
        const h2 = newList.querySelector(".text");
        check.addEventListener("change" , function(){
            if(check.checked) {
                 h2.classList.add("line-through");
                 h2.classList.add("opacity-[0.5]");
            }else{
                h2.classList.remove("line-through");
                 h2.classList.remove("opacity-[0.5]");

            }
        })

        const deletebtn = newList.querySelector(".delete")

        deletebtn.addEventListener("click" , () => {
            newList.remove()
        })


 const editbtn = newList.querySelector(".edit");

editbtn.addEventListener("click", () => {

    
    if (editbtn.textContent === "Edit") {

        const currentText = h2.textContent;

       
        const editInput = document.createElement("input");
        editInput.type = "text";
        editInput.value = currentText;
        editInput.className = "border px-2 py-1 rounded text-black";

        h2.replaceWith(editInput);
        editbtn.textContent = "Save";
        editInput.focus();

       
        editbtn.onclick = () => {
            const newValue = editInput.value.trim();
            if (newValue === "") {
                alert("Bo‘sh qoldirib bo‘lmaydi");
                return;
            }

            h2.textContent = newValue;
            editInput.replaceWith(h2);
            editbtn.textContent = "Edit";
        };
    }
});


        
        todoList.append(newList)
    }
}





todoForm.addEventListener("submit" , renderTodo);