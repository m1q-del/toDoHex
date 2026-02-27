tasks = [{ id: 1, text: 'Купить хлеб', completed: false }]

const input = document.querySelector("#taskInput")
const btn = document.querySelector("#addButton")
const taskList = document.querySelector("#taskList")
let id = 2

function render(){
    taskList.innerHTML = ""

    tasks.forEach(element => {
        const li = document.createElement("li")
        li.textContent = element.text
        taskList.appendChild(li)

        const liTasks = document.createElement("li")
        liTasks.className = element.completed ? "completed" : ""
        li.dataset.id = element.id

        const groupBtn = document.createElement("div")
        groupBtn.className = "btn-group"

        const complBtn = document.createElement("button")
        complBtn.className = "btn compl-btn"
        complBtn.textContent = element.completed ? "Задача выполнина" : "Задача не выполнина"

        complBtn.addEventListener("click", ()=>{
            completedTask(element.id)
        })

        const deletBtn = document.createElement("button")
        deletBtn.className = "btn del-btn"
        deletBtn.textContent = "Удалить"

        deletBtn.addEventListener("click" , ()=>{
            deletTask(element.id)
        })

        groupBtn.appendChild(complBtn)
        groupBtn.appendChild(deletBtn)

        li.appendChild(liTasks)
        li.appendChild(groupBtn)


    });

    counter(tasks)
}

function deletTask(id){
    tasks = tasks.filter(i => i.id != id)
    render()
}

function completedTask(id){
    tasks = tasks.map((element) =>{
        return element.id === id ? {...element, completed: !element.completed} : element
    })

    render()
}


function counter(task){
    const totalTask = task.length
    const compl2 = task.filter(i => i.completed).length

    document.getElementById("total-count").textContent = `Всего задача ${totalTask}`
    document.getElementById("completed-count").textContent = `Выполнено ${compl2}`
}


btn.addEventListener("click",()=>{
    const newTask = input.value.trim()

    if(newTask === ""){
        return
    }


    const nextId = id++

    tasks.push({
        id: nextId,
        text: newTask,
        completed: false
    })

    input.value = ""

    render()
} )