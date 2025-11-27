const form = document.getElementById("addTask");
const input = document.getElementById("todoInput");
const list = document.getElementById("taskList");

let editTD = null;

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const taskText = input.value.trim();
    if (!taskText) return;

    if (editTD) {
        editTD.querySelector(".task-name").textContent = taskText;
        editTD = null;
        input.value = "";
        return;
    }


    const tr = document.createElement("tr");

    tr.innerHTML = `
    <td class="task-name">${taskText}</td>
    <td>
        <button class="delete">Xoá</button>
        <button class="edit">Sửa</button>
    </td>
    `;

    const deleteBtn = tr.querySelector(".delete");
    const editBtn = tr.querySelector(".edit");

    deleteBtn.addEventListener("click", () => {
        tr.remove();
    });

    editBtn.addEventListener("click", () => {
        input.value = tr.querySelector(".task-name").textContent;
        input.focus();
        editTD = tr;
    });

    
    list.appendChild(tr);

    input.value = "";
    input.focus();


});