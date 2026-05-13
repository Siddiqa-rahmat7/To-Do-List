document.getElementById("add-btn").addEventListener("click", function() {
    let taskInput = document.getElementById("taskInput");
    let task = taskInput.value?.trim();
    if (task !== "") {
        let taskList = document.getElementById("taskList");

        let listItem = document.createElement("li");
        listItem.className = "task-item";

        let inputDiv = document.createElement("div");

        let checkBox = document.createElement("input")
        checkBox.type = "checkbox";
        checkBox.id = "check-box";
        checkBox.name = "check-box";
        checkBox.value = "task";

        let taskLabel = document.createElement("label");
        taskLabel.textContent = task;
        
        checkBox.addEventListener("click", function(){
            taskLabel.style.textDecoration = event.target.checked ? "line-through" : "none"
        }) 
    
        let btnDiv = document.createElement("div")

        let editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.textContent = "✏️";

        editBtn.addEventListener("click", function() {
            if(!taskLabel.isContentEditable){
                taskLabel.contentEditable = "true";
                editBtn.textContent = "Save";
            }
            else{
                taskLabel.contentEditable = "false";
                editBtn.textContent = "✏️"
            }
        });

        let deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "🗑️";

        deleteBtn.addEventListener("click", function() {
            listItem.remove();
        });
         
        inputDiv.append(checkBox, taskLabel)
        btnDiv.append(editBtn, deleteBtn)
        listItem.append(inputDiv, btnDiv);
        taskList.appendChild(listItem);

        taskInput.value = "";
    }
});

  
  