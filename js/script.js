function add(){
    // window.alert("Heyy");
    let task = document.getElementById("task");
    // alert(task.value);
    let ar = JSON.parse(localStorage.getItem("Data")) || [] ;
    ar.push(task.value);
    localStorage.setItem('Data',JSON.stringify(ar));
    showdata();
    window.location.reload();
}
function showdata(){
    let a= JSON.parse(localStorage.getItem("Data"));
    let ul = document.querySelector(".main ul")
    //console.log(a);
    a.forEach((b,i)=>{
        let li = document.createElement("li")
        li.innerHTML=`${b} <input type="button" id="bn" value="X" onclick="adelete(${i})"/>`;
        ul.appendChild(li);
        
    })

}

showdata();
function adelete(i){
    //alert(i);
    let a = JSON.parse(localStorage.getItem("Data"));
    a.splice(i,1);
    localStorage.setItem("Data", JSON.stringify(a));
    window.location.reload();
}