
    const taskForm = document.getElementById("task-form");
    const taskInput = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");
    const filterButtons = document.querySelectorAll(".filters button");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let filter = "all";

    function saveTasks() {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function renderTasks() {
      taskList.innerHTML = "";

      const filteredTasks = tasks.filter(task => {
        if (filter === "completed") return task.completed;
        if (filter === "uncompleted") return !task.completed;
        return true;
      });

      filteredTasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", () => {
          task.completed = !task.completed;
          saveTasks();
          renderTasks();
        });

        const textSpan = document.createElement("span");
        textSpan.textContent = task.text;
        textSpan.addEventListener("dblclick", () => editTask(index, textSpan));

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Supprimer";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", () => {
          tasks.splice(index, 1);
          saveTasks();
          renderTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
      });
    }

    function editTask(index, spanElement) {
      const input = document.createElement("input");
      input.type = "text";
      input.value = tasks[index].text;

      input.addEventListener("blur", () => {
        tasks[index].text = input.value.trim() || tasks[index].text;
        saveTasks();
        renderTasks();
      });

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") input.blur();
      });

      spanElement.replaceWith(input);
      input.focus();
    }

    taskForm.addEventListener("submit", e => {
      e.preventDefault();
      const text = taskInput.value.trim();
      if (text) {
        tasks.push({ text, completed: false });
        taskInput.value = "";
        saveTasks();
        renderTasks();
      }
      });

    filterButtons.forEach(button => {
      button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        filter = button.dataset.filter;
        renderTasks();
      });
    });

    renderTasks();

