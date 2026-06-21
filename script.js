let container = document.createElement("div");
document.body.appendChild(container);
container.className = "max-w-2xl mx-auto mt-10 bg-gray-100 p-6 rounded-xl shadow-lg "


let addbtn = document.createElement("button")
addbtn.innerText = ("Add");
addbtn.className = "bg-indigo-500 border border border-black p-3 m-4 rounded hover:bg-indigo-600";
container.appendChild(addbtn);


let frame1 = document.createElement("div");
frame1.className = "bg-white border border-green-400 p-4 m-4 rounded";
frame1.style.display = "block";

let frame2 = document.createElement("div");
frame2.className = "bg-slate border border-purple-400 p-4 m-4 rounded shadow";
frame2.style.display = "none";

container.appendChild(frame1);
container.appendChild(frame2);

addbtn.addEventListener("click", () => {
    if (frame1.style.display === "block") {
        frame1.style.display = "none";
        frame2.style.display = "block";
    } 
    else {
        frame1.style.display = "block";
        frame2.style.display = "none";
}
})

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
savebtn.className = "border border-black rounded p-2 m-2 bg-green-500"
frame1.appendChild(savebtn);

savebtn.addEventListener("click", () => {
    if(input.value == "" || desc.value == ""){
        alert("Enter details");
        return;
    }

    frame1.style.display = "none";
frame2.style.display = "block";

let taskarea = document.createElement("div");
frame2.appendChild(taskarea); 

let tasklabel = document.createElement("h3");
tasklabel.innerText = "Task";
tasklabel.className = "font-bold";
taskarea.appendChild(tasklabel);

let taskinput = document.createElement("h3");
taskinput.innerText = input.value;
taskinput.className = "border border-black bg-slate-300 p-2 m-2 ";
taskarea.appendChild(taskinput);

let deslabel = document.createElement("h3");
deslabel.innerText = "Description";
deslabel.className = "font-bold";
taskarea.appendChild(deslabel);

let description = document.createElement("p");
description.innerText = desc.value;
description.className = "border border-black bg-slate-300 p-2 p-4 ";
taskarea.appendChild(description);


let fullText = desc.value;

if(fullText.length > 20){

    description.innerText = fullText.slice(0,20) + "...";

    let readBtn = document.createElement("button");
    readBtn.innerText = "Read More";
    readBtn.className = "border border-black bg-blue-300 m-3 p-2";
    taskarea.appendChild(readBtn);

    readBtn.addEventListener("click", () => {

        if(readBtn.innerText == "Read More"){
            description.innerText = fullText;
            readBtn.innerText = "Read Less";
        }
        else{
            description.innerText = fullText.slice(0,20) + "...";
            readBtn.innerText = "Read More";
        }

    });

}
   else{
    description.innerText = fullText;
}


let editbtn = document.createElement("button");
editbtn.innerText = "✏️";
editbtn.className = "border border-black p-2 m-2 ";
taskarea.appendChild(editbtn);

editbtn.addEventListener("click", () => {
    let txt=prompt("Enter updated text");
    let des=prompt("Enter updated des");
    

    taskinput.innerText=txt;
    description.innerText=des;


})

let dltbtn = document.createElement("button");
dltbtn.innerText = "🗑️";
dltbtn.className = "border border-black p-2 m-2 ";
taskarea.appendChild(dltbtn);

dltbtn.addEventListener("click", () => {
    taskarea.remove();

})

let donebtn = document.createElement("button");
donebtn.innerText = "✅";
donebtn.className = "border border-black p-2 m-2";
taskarea.appendChild(donebtn);

donebtn.addEventListener("click", () => {
    if(taskinput.style.textDecoration === "line-through" && description.style.textDecoration === "line-through"){
        taskinput.style.textDecoration = "none";
        description.style.textDecoration = "none";
    }
    else {
        taskinput.style.textDecoration = "line-through";
        description.style.textDecoration = "line-through";
    }
})

input.value = "";
desc.value = "";
})