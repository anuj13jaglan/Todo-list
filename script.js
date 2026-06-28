let container = document.createElement("div");
document.body.appendChild(container);
container.className = " mx-auto mt-10 bg-gray-100 p-6 rounded";

let addbtn = document.createElement("button");
addbtn.innerText = "Add";
addbtn.className = "bg-indigo-500 border border-black p-3 m-4 rounded ";
container.appendChild(addbtn);

let hideshow = document.createElement("button");
hideshow.innerText = "Show";
hideshow.className = "border border-black p-2 m-4 rounded bg-blue-400";
container.appendChild(hideshow);

let frame1 = document.createElement("div");
frame1.className = "bg-white border border-green-400 p-4 m-4 rounded";
frame1.style.display = "none";

let frame2 = document.createElement("div");
frame2.className = "bg-purple border border-purple-400 p-4 m-4 rounded";
frame2.style.display = "none";

container.appendChild(frame1);
container.appendChild(frame2);

// search div
let searchDiv = document.createElement("div");
frame2.appendChild(searchDiv);

let searchInput = document.createElement("input");
searchInput.placeholder = "Search task name";
searchInput.className = "border border-black p-2 m-2";
searchDiv.appendChild(searchInput);

let searchBtn = document.createElement("button");
searchBtn.innerText = "Search";
searchBtn.className = "border border-black bg-yellow-300 p-2 m-2 rounded";
searchDiv.appendChild(searchBtn);

let notFound = document.createElement("p");
notFound.innerText = "No Task Found";
notFound.className = "text-center font-bold text-red-500";
notFound.style.display = "none";
frame2.appendChild(notFound);

// task container
let taskContainer = document.createElement("div");
frame2.appendChild(taskContainer);

let noTask = document.createElement("p");
noTask.innerText = "No Task Available";
noTask.className = "text-center font-bold";
taskContainer.appendChild(noTask);

// localStorage se tasks nikalna
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

addbtn.addEventListener("click", () => {
    if (frame1.style.display === "block") {
        frame1.style.display = "none";
        frame2.style.display = "block";
    } 
    else {
        frame1.style.display = "block";
        frame2.style.display = "none";
    }
});

hideshow.addEventListener("click", () => {
    if (hideshow.innerText === "Show") {
        frame1.style.display = "none";
        frame2.style.display = "block";
        hideshow.innerText = "Hide";
    } 
    else {
        frame1.style.display = "block";
        frame2.style.display = "none";
        hideshow.innerText = "Show";
    }
});

let currentTask = null;
let currentDesc = null;

let input = document.createElement("input");
input.placeholder = "Enter task Name";
input.className = "border border-black bg-purple-200 m-2 p-2";
frame1.appendChild(input);

let desc = document.createElement("input");
desc.placeholder = "Enter task description";
desc.className = "border border-black bg-purple-200 m-2 p-2";
frame1.appendChild(desc);

let savebtn = document.createElement("button");
savebtn.innerText = "Save";
savebtn.className = "border border-black rounded p-2 m-2 bg-green-500";
frame1.appendChild(savebtn);


// task screen par show karne ka function
function showTask(taskName, taskDesc, taskDate) {

    if (taskContainer.contains(noTask)) {
        noTask.remove();
    }

    let taskarea = document.createElement("div");
    taskarea.className = "taskbox border border-black p-3 m-3 bg-white rounded";
    taskContainer.prepend(taskarea);

    let tasklabel = document.createElement("h3");
    tasklabel.innerText = "Task";
    tasklabel.className = "font-bold";
    taskarea.appendChild(tasklabel);

    let taskinput = document.createElement("h3");
    taskinput.innerText = taskName;
    taskinput.className = "taskname border border-black bg-slate-300 p-2 m-2";
    taskarea.appendChild(taskinput);

    let deslabel = document.createElement("h3");
    deslabel.innerText = "Description";
    deslabel.className = "font-bold";
    taskarea.appendChild(deslabel);

    let description = document.createElement("p");
    description.className = "border border-black bg-slate-300 p-4";
    taskarea.appendChild(description);

    let fullText = taskDesc;

    if (fullText.length > 100) {

        description.innerText = fullText.slice(0, 100) + "...";

        let readBtn = document.createElement("button");
        readBtn.innerText = "Read More";
        readBtn.className = "border border-black bg-blue-300 m-3 p-2";
        taskarea.appendChild(readBtn);

        readBtn.addEventListener("click", () => {
            if (readBtn.innerText == "Read More") {
                description.innerText = fullText;
                readBtn.innerText = "Read Less";
            } 
            else {
                description.innerText = fullText.slice(0, 100) + "...";
                readBtn.innerText = "Read More";
            }
        });
    } 
    else {
        description.innerText = fullText;
    }

    let datetime = document.createElement("p");
    datetime.innerText = taskDate;
    datetime.className = "text-sm m-2";
    taskarea.appendChild(datetime);

    let editbtn = document.createElement("button");
editbtn.innerText = "✏️";
editbtn.className = "border border-black p-2 m-2";
taskarea.appendChild(editbtn);

let editSaveBtn = document.createElement("button");
editSaveBtn.innerText = "Save";
editSaveBtn.className = "border border-black p-2 m-2 bg-green-400";
editSaveBtn.style.display = "none";
taskarea.appendChild(editSaveBtn);

editbtn.addEventListener("click", () => {

    let editTaskInput = document.createElement("input");
    editTaskInput.value = taskinput.innerText;
    editTaskInput.className = "border border-black bg-yellow-100 p-2 m-2";

    let editDescInput = document.createElement("input");
    editDescInput.value = description.innerText;
    editDescInput.className = "border border-black bg-yellow-100 p-2 m-2";

    taskarea.replaceChild(editTaskInput, taskinput);
    taskarea.replaceChild(editDescInput, description);
    datetime.innerText = new Date().toLocaleString();

    editbtn.style.display = "none";
    editSaveBtn.style.display = "inline-block";

    editSaveBtn.addEventListener("click", () => {
        taskinput.innerText = editTaskInput.value;
        description.innerText = editDescInput.value;

        taskarea.replaceChild(taskinput, editTaskInput);
        taskarea.replaceChild(description, editDescInput);

        editSaveBtn.style.display = "none";
        editbtn.style.display = "inline-block";
    });
});

    

    let dltbtn = document.createElement("button");
    dltbtn.innerText = "🗑️";
    dltbtn.className = "border border-black p-2 m-2";
    taskarea.appendChild(dltbtn);

    dltbtn.addEventListener("click", () => {
    taskarea.remove();

    for (let i = 0; i < tasks.length; i++) {
        if (
            tasks[i].taskName == taskinput.innerText &&
            tasks[i].description == fullText &&
            tasks[i].date == taskDate
        ) {
            tasks.splice(i, 1);
            break;
        }
    }

    localStorage.setItem("tasks", JSON.stringify(tasks));

    if (tasks.length == 0) {
        taskContainer.appendChild(noTask);
    }
});

    let donebtn = document.createElement("button");
    donebtn.innerText = "✅";
    donebtn.className = "border border-black p-2 m-2";
    taskarea.appendChild(donebtn);

    donebtn.addEventListener("click", () => {
        if (
            taskinput.style.textDecoration === "line-through" &&
            description.style.textDecoration === "line-through"
        ) {
            taskinput.style.textDecoration = "none";
            description.style.textDecoration = "none";
        } 
        else {
            taskinput.style.textDecoration = "line-through";
            description.style.textDecoration = "line-through";
        }
    });
}

// search button ka kaam
searchBtn.addEventListener("click", () => {
    let searchValue = searchInput.value.toLowerCase().trim();

    let allTasks = document.querySelectorAll(".taskbox");

    if (searchValue == "") {
        allTasks.forEach((task) => {
            task.style.display = "block";
        });

        notFound.style.display = "none";
        return;
    }

    let found = false;

    allTasks.forEach((task) => {
        let taskName = task.querySelector(".taskname").innerText.toLowerCase();

        if (taskName.includes(searchValue)) {
            task.style.display = "block";
            found = true;
        } 
        else {
            task.style.display = "none";
        }
    });

    if (found == false) {
        notFound.style.display = "block";
    } 
    else {
        notFound.style.display = "none";
    }
});

// refresh hone ke baad old tasks show karna
for (let i = 0; i < tasks.length; i++) {
    showTask(tasks[i].taskName, tasks[i].description, tasks[i].date);
}

// save button ka kaam
savebtn.addEventListener("click", () => {

    if (currentTask != null) {

        currentTask.innerText = input.value;
        currentDesc.innerText = desc.value;

        currentTask = null;
        currentDesc = null;

        input.value = "";
        desc.value = "";

        frame1.style.display = "none";
        frame2.style.display = "block";
        hideshow.innerText = "Hide";

        return;
    }

    if (input.value == "" || desc.value == "") {
        alert("Enter details");
        return;
    }

    frame1.style.display = "none";
    frame2.style.display = "block";
    hideshow.innerText = "Hide";

    let taskObj = {
        taskName: input.value,
        description: desc.value,
        date: new Date().toLocaleString()
    };

    tasks.push(taskObj);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    showTask(taskObj.taskName, taskObj.description, taskObj.date);

    input.value = "";
    desc.value = "";
});
