const input = document.getElementById("todo-input");
const list = document.getElementById("My-list");
const addbtn = document.getElementById("add-btn");

//  enter-key
input.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addevent();
    }
});


function addevent() {
    const addingtodo = input.value.trim();
    if (addingtodo === "") {
        alert("pehly kuch likho");
        return;
    }

    const listitem = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.innerText = addingtodo;
 
    // Checkbox
    let checkbox = document.createElement('input');
    checkbox.classList.add("Checkbox")
    checkbox.type = 'checkbox';
    checkbox.onchange = function () {
        taskText.style.textDecoration = checkbox.checked ? "line-through" : "none";
    };

    // Editbtn
    const editbtn = document.createElement("button");
    editbtn.innerHTML = 'edit';
    editbtn.classList.add("editbtn")
    editbtn.onclick = function () {
        let text = prompt("Edit Anything:", taskText.innerText);
        if (text == null) {
            return;
        }
        else {

            taskText.innerText = text;
        }
    };

    // deletebtn
    const delbtn = document.createElement("button");
    delbtn.classList.add("delbtn")
    delbtn.innerHTML = 'Del';
    delbtn.onclick = function () {
        listitem.remove();
        updateCounter();
    };


    listitem.appendChild(checkbox);
    listitem.appendChild(taskText);
    listitem.appendChild(editbtn);
    listitem.appendChild(delbtn);
    list.appendChild(listitem);

    updateCounter();
    input.value = "";
}

// Counter 

function updateCounter() {
    let counterDisplay = document.getElementById("Tasks-li");
    let total = 0;

    for (let i = 0; i < list.children.length; i++) {
        total++;
    };

    counterDisplay.innerText = "Total count: " + total;
}