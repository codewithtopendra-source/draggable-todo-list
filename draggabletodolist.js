let tasksData = {}

const todo = document.querySelector("#todo")
const progress = document.querySelector("#progress")
const done = document.querySelector("#done")
let dragElement = null
const columns = [ todo, progress, done ]

function addTask(title, desc, column){
    const div = document.createElement("div")

    div.classList.add("task")
    div.setAttribute("draggable", "true")

    div.innerHTML = `
        <h2>${title}</h2>
        <p>${desc}</p>
        <button>Delete</button>
    `
    column.appendChild(div)

    div.addEventListener("drag", (e) =>{
        dragElement = div
    })
    const deleteBtn = div.querySelector("button")
    deleteBtn.addEventListener("click", () =>{
        div.remove()
        updateTaskCount()
    })

    return div
}
function updateTaskCount(){
    columns.forEach(col =>{
        const tasks = col.querySelectorAll(".task")
        const count = col.querySelector(".heading .right h3")

        tasksData[col.id] = Array.from(tasks).map(t =>{
            return {
                title: t.querySelector("h2").innerText,
                desc: t.querySelector("p").innerText
            }
        })
        localStorage.setItem("tasks", JSON.stringify(tasksData))
        count.innerText = tasks.length
    })
}
if(localStorage.getItem("tasks")){
    const data = JSON.parse(localStorage.getItem("tasks"))

    for(const col in data){
        const column = document.querySelector(`#${col}`)
        data[col].forEach(task =>{
            addTask(task.title, task.desc, column)
        })

        const tasks = column.querySelectorAll(".task")
        const count = column.querySelector(".heading .right h3")
        count.innerText = tasks.length
    }
    updateTaskCount()
}

const tasks = document.querySelectorAll(".task")

tasks.forEach((task) =>{
    task.addEventListener("drag",(e) =>{
        // console.log(e)
        dragElement = task
    })
})

function addDragEventsOnColumn(column){
    column.addEventListener("dragenter", (e) =>{
        e.preventDefault()
        column.classList.add("hover-over")
    })

    column.addEventListener("dragleave", (e) =>{
        e.preventDefault()
        column.classList.remove("hover-over")
    })

    column.addEventListener("dragover", (e) =>{
        e.preventDefault()
    })

    column.addEventListener("drop", (e) =>{
        e.preventDefault()
        column.appendChild(dragElement)
        column.classList.remove("hover-over")
        console.log("dropoped",e)

          updateTaskCount() 
    })

    // updateTaskCount()
}

addDragEventsOnColumn(todo)
addDragEventsOnColumn(progress)
addDragEventsOnColumn(done)

const modal = document.querySelector(".modal")
const modalBg = document.querySelector(".modal .bg")
const toggleModalBtn = document.querySelector("#toggle-modal")
const closeModalBtn = document.querySelector(".close-modal-btn")
const addTaskBtn = document.querySelector("#add-new-task")

toggleModalBtn.addEventListener("click", () =>{
    modal.classList.add("active")
})

closeModalBtn.addEventListener("click", () =>{
    modal.classList.remove("active")
})

// modalBg.addEventListener("click", () =>{
//     modal.classList.remove("active")
// })  

addTaskBtn.addEventListener("click", () =>{
    const taskTitle = document.querySelector("#task-title-input").value
    const taskDesc = document.querySelector("#task-desc-input").value

    if (!taskTitle.trim() || !taskDesc.trim()) {
        alert("Bro fill both fields 😤")
        return
    }

    addTask(taskTitle, taskDesc, todo)

    updateTaskCount()

    document.querySelector("#task-title-input").value = ""
    document.querySelector("#task-desc-input").value = ""
    modal.classList.remove("active")
})
