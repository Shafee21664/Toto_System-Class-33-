const Api = "http://localhost:3000/todos";

const todoForm = document.querySelector("#todo-form");
const todoList = document.querySelector("#todo-list ul");
const todoInput = document.querySelector("input");

const filterAllBtn = document.querySelector("#filter-all");
const filterActiveBtn = document.querySelector("#filter-active");
const filterCompliteBtn = document.querySelector("#filter-Complete");

let creatFilter = "all"; //all,active,Complite

async function lodaTodos() {
  let url = Api;
  if (creatFilter === "active") {
    url += "?isCompleate=false ";

    //   url = "http://localhost:3000/todos?isCompleted=true";
  } else if (creatFilter === "Complite") {
    url += "?isCompleate=true ";
    //   url = "http://localhost:3000/todos?isCompleted=false";
  }

  //   to detch ta api we use the try catch part
  try {
    const res = await fetch(url);
    const data = await res.json();
    console.log(data);
    //render to ke let todo er modhe call kora lagbe
    renderTodo(data);
  } catch (error) {
    todoList.innerHTML = `<li class="text-red-500">FAILED TO LOAD </li>`;
  }
}

//render data
function renderTodo(data) {
  todoList.innerHTML = "";

  if (data.length === 0) {
    todoList.innerHTML = `<li class="text-gray-100">The given Data is Null</li>`;
    return;
  }

  data.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "flex items-center gap-3";

    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    checkBox.checked = todo.isCompleate;
    checkBox.className = "w-5 h-4 cursor-pointer ";
    //add a event listener in the checkbox for toggoling  the incolplite fontLanguageOverride:

    checkBox.addEventListener("change", () => {
      toggleIsComplited(todo.id, checkBox.checked);
    });

    //title
    const leftDiv = document.createElement("div");
    leftDiv.className = "flex items-center gap-3";

    const title = document.createElement("span");
    title.textContent = todo.title;
    title.className = todo.isCompleate ? "line-through text-gray-400 " : "";

    // todo.className = todo.isCompleted
    // ? "line-through text-gray-400 "   // If completed
    // : " ";                             // If not completed
    leftDiv.appendChild(checkBox);
    leftDiv.appendChild(title);

    //delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete Todo";
    delBtn.className =
      "bg-red-500 text-white px-3 py-1 reunded hover:bg-red-600";

    //   dlt btn e event add korlam
    delBtn.addEventListener("click", () => {
      deleteTodo(todo.id);
    });

    li.appendChild(leftDiv);
    li.appendChild(delBtn);

    todoList.appendChild(li);
  });
}

//Option test
async function toggleIsComplited(todoId, isCompleate) {
  await fetch(`${Api}/${todoId}`, {
    method: "PATCH",
    body: JSON.stringify({ isCompleate }),
    headers: {
      "content-type": "application/json",
    },
  });
  await lodaTodos();
}

// dlt btn er Finction
async function deleteTodo(todoId) {
  await fetch(`${Api}/${todoId}`, {
    method: "DELETE",
  });
  await lodaTodos();
}

// creat er function
todoForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = todoInput.value.trim();

  if (!title) return; //jodi kichu na day(folcy value)

  await fetch(Api, {
    method: "POST",
    body: JSON.stringify({ title, isCompleate: false }),
    headers: {
      "content-type": "application/json",
    },
  });
  todoInput.value = "";
  await lodaTodos();
});

filterAllBtn.addEventListener("click", async () => {
  creatFilter = "all";
  setActiveFilterbtn();
  await lodaTodos();
});

filterCompliteBtn.addEventListener("click", async () => {
  creatFilter = "Complite";
  setActiveFilterbtn();
  await lodaTodos();
});

filterActiveBtn.addEventListener("click", async () => {
  creatFilter = "active";
  setActiveFilterbtn();
  await lodaTodos();
});

function setActiveFilterbtn() {
  // Reset classes based on current filter
  filterAllBtn.classList.toggle("bg-blue-500", creatFilter === "all");
  filterAllBtn.classList.toggle("bg-gray-300", creatFilter !== "all");

  filterCompliteBtn.classList.toggle("bg-blue-500", creatFilter === "Complite");
  filterCompliteBtn.classList.toggle("bg-gray-300", creatFilter !== "Complite");

  filterActiveBtn.classList.toggle("bg-blue-500", creatFilter === "active");
  filterActiveBtn.classList.toggle("bg-gray-300", creatFilter !== "active");
}

// Call once on page load
setActiveFilterbtn();
lodaTodos();
