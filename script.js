const add = document.querySelector(".add");
const formDiv = document.querySelector(".form");
const closeBtn = document.querySelector(".close");
const form = document.querySelector("form");
const tasks = document.querySelector(".tasks");
const addTaskBtn = document.querySelector(".add-task-btn");
const themeBtn = document.querySelector(".theme-btn")

themeBtn.addEventListener('click',() => {
    const currentTheme = document.body.getAttribute('data-theme');

    if(currentTheme === 'dark'){
        document.body.setAttribute('data-theme', 'light')
        themeBtn.textContent = "Dark🌙"
    }else{
        document.body.setAttribute('data-theme', 'dark');
        themeBtn.textContent = "Light 🔆"
    }
})



add.addEventListener("click", () => {
  formDiv.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  formDiv.style.display = "none";
});

let taskName = null;
let category = null;

let editingTask = null;


form.addEventListener("submit", (event) => {
  event.preventDefault();
  console.log(event);

  taskName = event.target[0].value;
  category = event.target[1].value;

  if (taskName.trim() === "" || category.trim() === "") {
    alert("Please fill all the fields");
    return;
  }

  //   tasks.innerHTML += `<div class="task">
  //               <div class="taskname">
  //                   <h3>${taskName}</h3>
  //               </div>
  //               <div class="task-btns">
  //                   <button class="complete task-btn">Complete</button>
  //                   <button class="edit task-btn">edit</button>
  //                   <button class="delete task-btn">delete</button>
  //               </div>
  //           </div>`


  if(editingTask){
    editingTask.querySelector("h3").textContent = taskName;
    
    editingTask.dataset.taskName = taskName;
    editingTask.dataset.category = category;

    editingTask = null;
    addTaskBtn.textContent = "Add Task"
  }
  else{
    const task = document.createElement("div");
  task.classList.add("task");

  task.dataset.taskName = taskName;
  task.dataset.category = category;

  const taskNameDiv = document.createElement("div");
  taskNameDiv.classList.add("taskname");

  const h3 = document.createElement("h3");

  const taskBtns = document.createElement("div");
  taskBtns.classList.add("task-btns");

  var completeBtn = document.createElement("button");
  completeBtn.textContent = "Complete";
  completeBtn.classList.add("complete", "task-btn");
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit", "task-btn");
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete", "task-btn");

  h3.textContent = taskName;
  taskNameDiv.appendChild(h3);
  taskBtns.append(completeBtn, editBtn, deleteBtn);
  task.append(taskNameDiv, taskBtns);
  tasks.appendChild(task);


  completeBtn.addEventListener("click", () => {
    completeBtn.textContent = "Completed";
    completeBtn.style.backgroundColor = "green";
  });

  editBtn.addEventListener("click", () => {
    editingTask = task;

    addTaskBtn.textContent = "Update"
    formDiv.style.display = "flex";
    form[0].value = task.dataset.taskName;
    form[1].value = task.dataset.category;
    
  });

  deleteBtn.addEventListener("click", () => {
    task.remove();
  });
  }

  

  form.reset();
  formDiv.style.display = "none";
});
