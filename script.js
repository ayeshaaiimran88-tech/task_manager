let todo=[]
let list=document.querySelector(".list")
function addingTask(){
    let task=document.querySelector("input")
    let get=task.value;
    if (get==="" || get===" "){
        alert("please enter your task  fist!..")
        return;
    }
    todo.push(get)
    task.value="";
    showlist();
    document.querySelector(".list").style.display="block";

}
    function showlist() {
  let finalhtml = "";
  for (let i = 0; i < todo.length; i++) {
    finalhtml =
      finalhtml +
      ` <p styly="font-size:80px ">
        ${todo[i]}      
        <button onclick="update(${i})" >Edit</button>
        <button onclick="deleted(${i})">Delete</button>
        
        </p>`;
  }

  list.innerHTML = finalhtml;
}
function deleted(index) {
  todo.splice(index, 1);
  showlist();
}
function update(index) {
  let updated = prompt("Update your task::", todo[index]);
  if (updated !== null && updated !== "") {
    todo[index] = updated;
    showlist();
  }
}

