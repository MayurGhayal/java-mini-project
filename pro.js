
let inputBox = document.getElementById("input");
let addBtn = document.getElementById("btn");

addBtn.addEventListener("click", () => {

    if (inputBox.value !== "") {

        let li = document.createElement("li");

        li.innerHTML = `
            <span>${inputBox.value}</span>
            <button class="deleteBtn">Delete</button>
            <button class="editBtn">Edit</button>
        `;

        document.getElementById("parentList").appendChild(li);

        // delete task
        let deleteBtn = li.querySelector(".deleteBtn");
        deleteBtn.addEventListener("click", () => {
            li.remove();
        });

        // edit task
        let editBtn = li.querySelector(".editBtn");
        let span = li.querySelector("span");
        editBtn.addEventListener("click", () => {
            let updatedValue = prompt("Edit your task", span.textContent);
            if (updatedValue.trim() !== "") {
                span.textContent = updatedValue;
            }
        });

        inputBox.value = "";
    }

    else {
        alert("Please add some task !");
    }
});

