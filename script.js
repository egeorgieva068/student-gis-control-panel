function showMessage(){
let name=document.getElementById("nameInput").value;
let msg=document.getElementById("message");

if(name===""){
msg.innerText="Моля, въведете име";
}else{
msg.innerText="Здравей, "+name;
}
}

function showPanel(){
document.getElementById("panel").classList.remove("hidden");
}

function hidePanel(){
document.getElementById("panel").classList.add("hidden");
}

function changeLayer(){
document.getElementById("layerText").innerText="Layer: Rivers";
}