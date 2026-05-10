// verifiers //
let navAdd = document.querySelector("#addBtn") as HTMLButtonElement;
let addBoxCloseBtn = document.querySelector("#addBoxCloseBtn") as HTMLButtonElement;
let addBoxCancelBtn = document.querySelector("#addBoxCancelBtn") as HTMLButtonElement;
let addBoxSubmitBtn = document.querySelector("#addBoxSubmitBtn") as HTMLButtonElement;
let addBoxEditBtn = document.querySelector("#addBoxEditBtn") as HTMLButtonElement;

let addBox = document.querySelector("#addBox") as HTMLDivElement;
let toDoCount = document.querySelector("#toDoCount") as HTMLDivElement;
let inProgCount = document.querySelector("#inProgCount") as HTMLDivElement;
let completedCount = document.querySelector("#completedCount") as HTMLDivElement;
let toDoBoxContent = document.querySelector("#toDoBoxContent") as HTMLDivElement;
let inProgressBoxContent = document.querySelector("#inProgressBoxContent") as HTMLDivElement;
let completedBoxContent = document.querySelector("#completedBoxContent") as HTMLDivElement;

let boxForm = document.querySelector("#boxForm") as HTMLFormElement;
let addTaskName = document.querySelector("#addTaskName") as HTMLInputElement;
let addTaskPriority = document.querySelector("#addTaskPriority") as HTMLInputElement;
let addTaskDate = document.querySelector("#addTaskDate") as HTMLInputElement;
let addTaskDesc = document.querySelector("#addTaskDesc") as HTMLInputElement;
// ---------- //

// interfaces //
interface taskData {
  id: number;
  name: string;
  priority: string;
  desc: string;
  date: string;
  createdAt: number;
}
interface taskLists {
  toDo: taskData[];
  inProgress: taskData[];
  completed: taskData[];
}
let arrays: taskLists = (JSON.parse(
  localStorage.getItem("tasks") || "null",
) as taskLists) || {
  toDo: [],
  inProgress: [],
  completed: [],
};
// ---------- //

// Initial render //
renderAll();
// ---------- //

// functions //
function closeBox() {
  boxForm.reset();
  isEditing = false;
  editingIndex = null;
  addBox.classList.replace("d-block", "d-none");
  addBoxEditBtn.classList.add("d-none");
  addBoxSubmitBtn.classList.remove("d-none");
}
function showBox() {
  addBox.classList.replace("d-none", "d-block");
}
function showEditBox(): void {
  addBox.classList.replace("d-none", "d-block");
  addBoxEditBtn.classList.remove("d-none");
  addBoxSubmitBtn.classList.add("d-none");
}
function addTask() {
  const task: taskData = {
    id: Date.now(),
    name: addTaskName.value,
    priority: addTaskPriority.value,
    desc: addTaskDesc.value,
    date: addTaskDate.value,
    createdAt: Date.now(),
  };
  arrays.toDo.push(task);
  saveTask();
  closeBox();
  renderAll();
}
function saveTask(): void {
  localStorage.setItem("tasks", JSON.stringify(arrays));
}
function displayTask(task?: taskData): void {
  if (task) {
    const selectedDate = new Date(task.date);
    const today = new Date();
    const threeDaysLater = new Date();
    threeDaysLater.setDate(today.getDate() + 3);

    toDoBoxContent.innerHTML += `
      <div class="task mt-3 p-3 rounded-3 d-flex flex-column">
        <div class="taskId d-flex flex-row align-items-center justify-content-between">
          <div class="id d-flex flex-row align-items-center text-secondary">
            <i class="fa-solid fa-circle fs-8 me-2"></i>
            <p class="m-0 fs-7">#${arrays.toDo.indexOf(task) + 1}</p>
          </div>
          <div class="taskEditBtns d-flex flex-row align-items-center column-gap-2">
            <button data-index=${arrays.toDo.indexOf(task)} class="edit-btn btn rounded-3 p-1 fs-7"><i class="fa-solid fa-pen"></i></button>
            <button data-index=${arrays.toDo.indexOf(task)} class="delete-btn btn rounded-3 p-1 fs-7"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
        <div class="taskBody d-flex flex-column row-gap-2 align-items-start border-bottom">
          <p class="m-0 fw-bold fs-5">${task.name}</p>
          ${task.desc ? `<p class="m-0">${task.desc}</p>` : ``}
          <div class="tags d-flex flex-row column-gap-2 align-items-center">
          ${
            task.priority === "low"
              ? `          <div class="tag d-flex flex-row align-items-center rounded-pill bg-primary-subtle text-primary text-uppercase p-1 fs-7">
            <i class="fa-solid fa-circle fs-8 me-2"></i>
            <p class="m-0">${task.priority}</p>
          </div>`
              : task.priority == "high"
                ? `<div class="tag d-flex flex-row align-items-center rounded-pill bg-danger-subtle text-danger text-uppercase p-1 fs-7">
            <i class="fa-solid fa-circle fs-8 me-2"></i>
            <p class="m-0">${task.priority}</p>
          </div>`
                : `          <div class="tag d-flex flex-row align-items-center rounded-pill bg-warning-subtle text-warning text-uppercase p-1 fs-7">
            <i class="fa-solid fa-circle fs-8 me-2"></i>
            <p class="m-0">${task.priority}</p>
          </div>`
          }
          ${
            selectedDate < threeDaysLater
              ? `
            <div class="d-flex flex-row align-items-center rounded-pill bg-danger-subtle text-danger text-uppercase p-1 fs-7"><i class="fa-solid fa-circle fs-8 me-2"></i>Due Soon</div>
            `
              : ``
          }
          </div>
          <div class="dates d-flex flex-row column-gap-3 mb-2">
            ${task.date ? `<div class="date text-secondary fs-7"><i class="fa-solid fa-calendar"></i>${task.date}</div>` : ``}
            <div class="time text-secondary fs-7"><i class="fa-solid fa-clock"></i><span class="timer" data-created="${task.createdAt}">just now</span></div>
          </div>
        </div>
        <div class="taskButtons d-flex flex-row column-gap-2 align-items-center mt-3">
          <button data-index=${arrays.toDo.indexOf(task)} class="btn start-btn rounded-3 text-capitalize fs-7"><i class="fa-solid fa-play"></i>start</button>
          <button data-index=${arrays.toDo.indexOf(task)} class="btn complete-btn rounded-3 text-capitalize fs-7"><i class="fa-solid fa-check"></i>complete</button>
        </div>
      </div>
    `;
  }
}
function displayInProgressTasks(task?: taskData): void {
  if (task) {
    const selectedDate = new Date(task.date);
    const today = new Date();
    const threeDaysLater = new Date();
    threeDaysLater.setDate(today.getDate() + 3);

    inProgressBoxContent.innerHTML += `
      <div class="task mt-3 p-3 rounded-3 d-flex flex-column">
        <div class="taskId d-flex flex-row align-items-center justify-content-between">
          <div class="id d-flex flex-row align-items-center text-secondary">
            <i class="fa-solid fa-circle fs-8 me-2 text-warning"></i>
            <p class="m-0 fs-7">#${arrays.inProgress.indexOf(task) + 1}</p>
          </div>
          <div class="taskEditBtns d-flex flex-row align-items-center column-gap-2">
            <button data-index=${arrays.inProgress.indexOf(task)} class="edit-btn btn rounded-3 p-1 fs-7"><i class="fa-solid fa-pen"></i></button>
            <button data-index=${arrays.inProgress.indexOf(task)} class="delete-btn btn rounded-3 p-1 fs-7"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
        <div class="taskBody d-flex flex-column row-gap-2 align-items-start border-bottom">
          <p class="m-0 fw-bold fs-5">${task.name}</p>
          ${task.desc ? `<p class="m-0">${task.desc}</p>` : ``}
          <div class="tags d-flex flex-row column-gap-2 align-items-center">
          ${
            task.priority === "low"
              ? `          <div class="tag d-flex flex-row align-items-center rounded-pill bg-primary-subtle text-primary text-uppercase p-1 fs-7">
            <i class="fa-solid fa-circle fs-8 me-2"></i>
            <p class="m-0">${task.priority}</p>
          </div>`
              : task.priority == "high"
                ? `<div class="tag d-flex flex-row align-items-center rounded-pill bg-danger-subtle text-danger text-uppercase p-1 fs-7">
            <i class="fa-solid fa-circle fs-8 me-2"></i>
            <p class="m-0">${task.priority}</p>
          </div>`
                : `          <div class="tag d-flex flex-row align-items-center rounded-pill bg-warning-subtle text-warning text-uppercase p-1 fs-7">
            <i class="fa-solid fa-circle fs-8 me-2"></i>
            <p class="m-0">${task.priority}</p>
          </div>`
          }
          ${
            selectedDate < threeDaysLater
              ? `
            <div class="d-flex flex-row align-items-center rounded-pill bg-danger-subtle text-danger text-uppercase p-1 fs-7"><i class="fa-solid fa-circle fs-8 me-2"></i>Due Soon</div>
            `
              : ``
          }
          </div>
          <div class="dates d-flex flex-row column-gap-3 mb-2">
            ${task.date ? `<div class="date text-secondary fs-7"><i class="fa-solid fa-calendar"></i>${task.date}</div>` : ``}
            <div class="time text-secondary fs-7"><i class="fa-solid fa-clock"></i><span class="timer" data-created="${task.createdAt}">just now</span></div>
          </div>
        </div>
        <div class="taskButtons d-flex flex-row column-gap-2 align-items-center mt-3">
        <button data-index=${arrays.inProgress.indexOf(task)} class="btn toDo-btn rounded-3 text-capitalize fs-7"><i class="fa-solid fa-arrow-rotate-left"></i>To Do</button>
        <button data-index=${arrays.inProgress.indexOf(task)} class="btn complete-btn rounded-3 text-capitalize fs-7"><i class="fa-solid fa-check"></i>complete</button>
        </div>
      </div>
    `;
  }
}
function displayCompletedTasks(task?: taskData): void {
  if (task) {
    const selectedDate = new Date(task.date);
    const today = new Date();
    const threeDaysLater = new Date();
    threeDaysLater.setDate(today.getDate() + 3);

    completedBoxContent.innerHTML += `
      <div class="task mt-3 p-3 rounded-3 d-flex flex-column">
        <div class="taskId d-flex flex-row align-items-center justify-content-between">
          <div class="id d-flex flex-row align-items-center text-secondary">
            <i class="fa-solid fa-circle fs-8 me-2 text-success"></i>
            <p class="m-0 fs-7">#${arrays.completed.indexOf(task) + 1}</p>
          </div>
          <div class="taskEditBtns d-flex flex-row align-items-center column-gap-2">
            <button data-index=${arrays.completed.indexOf(task)} class="edit-btn btn rounded-3 p-1 fs-7"><i class="fa-solid fa-pen"></i></button>
            <button data-index=${arrays.completed.indexOf(task)} class="delete-btn btn rounded-3 p-1 fs-7"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
        <div class="taskBody d-flex flex-column row-gap-2 align-items-start border-bottom">
          <p class="m-0 fw-bold fs-5 text-decoration-line-through">${task.name}</p>
          ${task.desc ? `<p class="m-0">${task.desc}</p>` : ``}
          <div class="tags d-flex flex-row column-gap-2 align-items-center">
          ${
            task.priority === "low"
              ? `          <div class="tag d-flex flex-row align-items-center rounded-pill bg-primary-subtle text-primary text-uppercase p-1 fs-7">
            <i class="fa-solid fa-circle fs-8 me-2"></i>
            <p class="m-0">${task.priority}</p>
          </div>`
              : task.priority == "high"
                ? `<div class="tag d-flex flex-row align-items-center rounded-pill bg-danger-subtle text-danger text-uppercase p-1 fs-7">
            <i class="fa-solid fa-circle fs-8 me-2"></i>
            <p class="m-0">${task.priority}</p>
          </div>`
                : `          <div class="tag d-flex flex-row align-items-center rounded-pill bg-warning-subtle text-warning text-uppercase p-1 fs-7">
            <i class="fa-solid fa-circle fs-8 me-2"></i>
            <p class="m-0">${task.priority}</p>
          </div>`
          }
          <div class="tag d-flex flex-row align-items-center rounded-pill bg-success-subtle text-success text-uppercase p-1 fs-7">
            <i class="fa-solid fa-check fs-7"></i>
            <p class="m-0">Done</p>
          </div>
          ${
            selectedDate < threeDaysLater
              ? `
            <div class="d-flex flex-row align-items-center rounded-pill bg-danger-subtle text-danger text-uppercase p-1 fs-7"><i class="fa-solid fa-circle fs-8 me-2"></i>Due Soon</div>
            `
              : ``
          }
          </div>
          <div class="dates d-flex flex-row column-gap-3 mb-2">
            ${task.date ? `<div class="date text-secondary fs-7"><i class="fa-solid fa-calendar"></i>${task.date}</div>` : ``}
            <div class="time text-secondary fs-7"><i class="fa-solid fa-clock"></i><span class="timer" data-created="${task.createdAt}">just now</span></div>
          </div>
        </div>
        <div class="taskButtons d-flex flex-row column-gap-2 align-items-center mt-3">
        <button data-index=${arrays.completed.indexOf(task)} class="btn toDo-btn rounded-3 text-capitalize fs-7"><i class="fa-solid fa-arrow-rotate-left"></i>To Do</button>
        <button data-index=${arrays.completed.indexOf(task)} class="btn start-btn rounded-3 text-capitalize fs-7"><i class="fa-solid fa-play"></i>start</button>
        </div>
      </div>
    `;
  }
}
function displayListsCount(): void {
  toDoCount.innerHTML = `${arrays.toDo.length} Tasks`;
  inProgCount.innerHTML = `${arrays.inProgress.length} Tasks`;
  completedCount.innerHTML = `${arrays.completed.length} Tasks`;
}
function moveToCompleted(index: number): void {
  const task = arrays.inProgress[index] || arrays.toDo[index];

  if (arrays.inProgress[index]) {
    arrays.inProgress.splice(index, 1);
    arrays.completed.push(task);
  } else if (arrays.toDo[index]) {
    arrays.toDo.splice(index, 1);
    arrays.completed.push(task);
  }

  saveTask();
  renderAll();
}
function moveToToDo(index: number): void {
  const task = arrays.inProgress[index] || arrays.completed[index];

  if (arrays.inProgress[index]) {
    arrays.inProgress.splice(index, 1);
    arrays.toDo.push(task);
  } else if (arrays.completed[index]) {
    arrays.completed.splice(index, 1);
    arrays.toDo.push(task);
  }

  saveTask();
  renderAll();
}
function moveToInProgress(index: number): void {
  const task = arrays.toDo[index] || arrays.completed[index];

  if (arrays.toDo[index]) {
    arrays.toDo.splice(index, 1);
    arrays.inProgress.push(task);
  } else if (arrays.completed[index]) {
    arrays.completed.splice(index, 1);
    arrays.inProgress.push(task);
  }

  saveTask();
  renderAll();
}
function deleteTask(index: number): void {
  if (arrays.toDo[index]) {
    arrays.toDo.splice(index, 1);
  } else if (arrays.inProgress[index]) {
    arrays.inProgress.splice(index, 1);
  } else if (arrays.completed[index]) {
    arrays.completed.splice(index, 1);
  }
  saveTask();
  renderAll();
}
function editTask(index: number): void {
  showEditBox();
  isEditing = true;
  editingIndex = index;
  const task =
  arrays.toDo[index] || arrays.inProgress[index] || arrays.completed[index];
  
  if (task) {
    addTaskName.value = task.name;
    addTaskPriority.value = task.priority;
    addTaskDate.value = task.date;
    addTaskDesc.value = task.desc;
  }
}
function renderAll(): void {
  if (arrays.toDo.length === 0) {
    toDoBoxContent.innerHTML = `             
      <div class="emptyMess d-flex flex-column justify-content-center align-items-center row-gap-2 py-big text-secondary ">
        <i class="fa-solid fa-folder-open fs-2"></i>
        <p class="m-0">No Tasks Yet</p>
        <p class="m-0">Click + to add one</p>
      </div>`;
  } else {
    toDoBoxContent.innerHTML = "";
    arrays.toDo.forEach((task) => displayTask(task));
  }

  if (arrays.inProgress.length === 0) {
    inProgressBoxContent.innerHTML = `              
          <div class="emptyMess d-flex flex-column justify-content-center align-items-center row-gap-2 py-big text-secondary ">
            <i class="fa-solid fa-folder-open fs-2"></i>
            <p class="m-0">No Tasks Yet</p>
            <p class="m-0">Click + to add one</p>
          </div>`;
  } else {
    inProgressBoxContent.innerHTML = "";
    arrays.inProgress.forEach((task) => displayInProgressTasks(task));
  }

  if (arrays.completed.length === 0) {
    completedBoxContent.innerHTML = `              
          <div class="emptyMess d-flex flex-column justify-content-center align-items-center row-gap-2 py-big text-secondary ">
            <i class="fa-solid fa-folder-open fs-2"></i>
            <p class="m-0">No Tasks Yet</p>
            <p class="m-0">Click + to add one</p>
          </div>`;
  } else {
    completedBoxContent.innerHTML = "";
    arrays.completed.forEach((task) => displayCompletedTasks(task));
  }

  updateTimers();
  displayListsCount();
}
// ----------//

// for the editing //
let isEditing: boolean = false;
let editingIndex: number | null = null;
// ----------/

// events //
navAdd.onclick = showBox;
addBoxCancelBtn.onclick = closeBox;
addBoxCloseBtn.onclick = closeBox;
addBoxSubmitBtn.onclick = (e) => {
  if (!nameRegex.test(addTaskName.value)) {
    e.preventDefault();
    addTaskName.classList.add("is-invalid");
    inputError.classList.add("d-none");
    emptyError.classList.remove("d-none");
    return;
  }
  addTask();
  saveTask();
  renderAll();
};
addBoxEditBtn.onclick = (e) => {
  if (isEditing && editingIndex !== null) {
    e.preventDefault();
    let task =
      arrays.toDo[editingIndex] ||
      arrays.inProgress[editingIndex] ||
      arrays.completed[editingIndex];
    if (task) {
      task.name = addTaskName.value;
      task.priority = addTaskPriority.value;
      task.date = addTaskDate.value;
      task.desc = addTaskDesc.value;
    }
    isEditing = false;
    editingIndex = null;
  }
  saveTask();
  closeBox();
  renderAll();
};
document.addEventListener("click", (e) => {
  const target = e.target as HTMLElement;
  const startBtn = target.closest(".start-btn") as HTMLButtonElement;
  const completeBtn = target.closest(".complete-btn") as HTMLButtonElement;
  const deleteBtn = target.closest(".delete-btn") as HTMLButtonElement;
  const toDoBtn = target.closest(".toDo-btn") as HTMLButtonElement;
  const editBtn = target.closest(".edit-btn") as HTMLButtonElement;

  if (startBtn) {
    const elIndex = startBtn.dataset.index;
    moveToInProgress(Number(elIndex));
  }

  if (completeBtn) {
    const elIndex = completeBtn.dataset.index;
    moveToCompleted(Number(elIndex));
  }

  if (toDoBtn) {
    const elIndex = toDoBtn.dataset.index;
    moveToToDo(Number(elIndex));
  }

  if (deleteBtn) {
    const elIndex = deleteBtn.dataset.index;
    deleteTask(Number(elIndex));
  }

  if (editBtn) {
    const elIndex = editBtn.dataset.index;
    editTask(Number(elIndex));
  }
});
// ---------- //

// task name verifier //
const nameRegex = /^(?!\s*$).{3,}$/;
const inputError = document.querySelector(".inputError") as HTMLDivElement;
const emptyError = document.querySelector(".emptyError") as HTMLDivElement;
addTaskName.addEventListener("input", () => {
  if (nameRegex.test(addTaskName.value)) {
    addTaskName.classList.remove("is-invalid");
    addTaskName.classList.add("is-valid");
    emptyError.classList.add("d-none");
    inputError.classList.add("d-none");
    addBoxSubmitBtn.classList.remove("disabled");
  } else {
    addTaskName.classList.remove("is-valid");
    addTaskName.classList.add("is-invalid");
    emptyError.classList.add("d-none");
    inputError.classList.remove("d-none");
    addBoxSubmitBtn.classList.add("disabled");
  }
});
// ---------- //

// Update all `.timer` elements based on their `data-created` timestamp //
function updateTimers(): void {
  const timers = document.querySelectorAll<HTMLSpanElement>(".timer");
  const now = Date.now();
  timers.forEach((el) => {
    const createdAttr = el.getAttribute("data-created");
    const created = createdAttr ? parseInt(createdAttr, 10) : 0;
    const diffMs = Math.max(0, now - created);
    const minutes = Math.floor(diffMs / 60000);
    if (minutes <= 0) {
      el.textContent = "just now";
    } else if (minutes === 1) {
      el.textContent = "1 minute ago";
    } else {
      el.textContent = `${minutes} minutes ago`;
    }
  });
}
// Refresh timers every 30 seconds
setInterval(updateTimers, 30000);
