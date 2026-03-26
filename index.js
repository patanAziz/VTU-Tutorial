let input = document.getElementById("text");
let btn = document.getElementById("addBtn");
let list = document.getElementById('taskList');
let cnt = document.getElementById('count');
let hbtn = document.getElementById('light')


btn.addEventListener("click",function(){
    let data = input.value;
    if(data === "") return;
    list.innerHTML += `<li class=listLi>${data}</li>`;
    input.value = "";
    UpdateCount();
});

function UpdateCount(){
    let t = document.getElementsByClassName('listLi');
    cnt.innerHTML = t.length;
}

hbtn.addEventListener('click',function(){
    let tlist =document.querySelectorAll('.listLi');
    tlist.forEach(function(task){
        task.classList.toggle("highlight");
    })
})