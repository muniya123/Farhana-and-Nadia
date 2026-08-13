const name=document.getElementById("name");
const email=document.getElementById("email");
const message=document.getElementById("message");
const submitBtn=document.getElementById("submitBtn");
const output=document.getElementById("output");
const options=document.getElementById("options")
const resetBtn=document.getElementById("resetBtn")

function submitValues(event){
    event.preventDefault();
    output.innerHTML = "<br>My Name:" + name.value +"<br>Email:" + email.value +"<br>Message:"+ message.value+"<br>options i choose: "+options.value;
   
}

submitBtn.addEventListener("click",submitValues);

function resetValues(){
        output.innerHTML = "";
    }
    resetBtn.addEventListener("click",resetValues);
