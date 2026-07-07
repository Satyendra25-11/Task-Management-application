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



  // completeBtn.addEventListener("click", () => {
  //   completeBtn.textContent = "Completed";
  //   completeBtn.style.backgroundColor = "green";
  // });

  // editBtn.addEventListener("click", () => {
  //   editingTask = task;

  //   addTaskBtn.textContent = "Update"
  //   formDiv.style.display = "flex";
  //   form[0].value = task.dataset.taskName;
  //   form[1].value = task.dataset.category;
    
  // });

  // deleteBtn.addEventListener("click", () => {
  //   task.remove();
  // });




    // IT IS CREATED USING EVENT DELEGATION

  //  if(event.target.matches(".complete")){
  //     // completeBtn.textContent = "Completed";
  //     // completeBtn.style.backgroundColor = "green";
  //   }

  //   if(event.target.matches(".edit")){
  //  editingTask = task;

  //   addTaskBtn.textContent = "Update"
  //   formDiv.style.display = "flex";
  //   form[0].value = task.dataset.taskName;
  //   form[1].value = task.dataset.category;
  //   }
    
  //   if(event.target.matches(".delete")){
  //     task.remove();
  //   }

  }

  form.reset();
  formDiv.style.display = "none";
});




// IT IS CREATED USING EVENT DELEGATION

  tasks.addEventListener('click',(event)=>{
    event.stopPropagation()
    // console.log(event.target);

    let completeBtn = event.target.closest(".complete , .completed")
    // if(!matchedElement) return;
    if(completeBtn){
       if(completeBtn.classList.contains('complete')){
      completeBtn.classList.remove('complete');
     completeBtn.classList.add('completed')
      completeBtn.textContent = "Completed"
      console.log(completeBtn);
      // matchedElement.style.backgroundColor = "green"
    }else if(completeBtn.classList.contains('completed')){
      completeBtn.classList.remove('completed');
      completeBtn.classList.add('complete')
       completeBtn.textContent = "Complete"
    }
    return
    }
   
    
      //  matchedElement.classList.add('completed')
      // console.log(matchedElement);

   const editBtn = event.target.closest(".edit")
    if(editBtn){
      const currentTask = editBtn.closest('.task')
      editingTask = currentTask

    addTaskBtn.textContent = "Update"
    formDiv.style.display = "flex";
    form[0].value = currentTask.dataset.taskName;
    form[1].value = currentTask.dataset.category;

      return
    }
    

    const deleteBtn = event.target.closest('.delete')
    if(deleteBtn.classList.contains("delete")){
      const currentTask = deleteBtn.closest('.task')
      currentTask.remove()
      return
    }
    
  })





const searchBox = document.querySelector('.search-box')

searchBox.addEventListener('input',()=>{
  const searchValue = searchBox.value.toLowerCase();
  const allTasks = document.querySelectorAll(".task")

  allTasks.forEach(task => {
    const taskText = task.querySelector('h3').textContent.toLowerCase();

    if(taskText.includes(searchValue)){
      task.style.display = "flex"
    }else{
      task.style.display = "none"
    }
  });
})







const grandparent = document.querySelector('.grandparent')
const parent = document.querySelector('.parent')
const child = document.querySelector('.child')
const btn = document.querySelector('.btn')


btn.addEventListener('click',()=>{
  console.log("Bubbling : Button");
})

child.addEventListener('click',()=>{
  console.log("Bubbling : Child");
})

grandparent.addEventListener('click',()=>{
  console.log("Bubbling : Grandparent");
})

parent.addEventListener('click',()=>{
  console.log("Bubbling : Perent");
})



btn.addEventListener('click',()=>{
  console.log("Capturing : Button");
},true)

child.addEventListener('click',()=>{
  console.log("Capturing : Child");
},true)

grandparent.addEventListener('click',()=>{
  console.log("Capturing : Grandparent");
},true)

parent.addEventListener('click',()=>{
  console.log("Capturing : Perent");
},true)
