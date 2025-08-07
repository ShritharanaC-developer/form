function guvi(name,email,aadhar,type){
    this.name=name
    this.email=email
    this.aadhar=aadhar
    this.type=type
}


//add the method to validate the prototype
display.prototype.validate=function(guvi){

if(guvi.name.length<2||guvi.email.length<5||guvi.aadhar.length<12){
    return false
}
 else
 return true
}

//clear form
display.prototype.clear=function(){
    let guviform=document.getElementById('registerfoem');
    guviform.reset();
}


display.prototype.add=function(guvi){
    tablebody=document.getElementById("tableBody")
    let uilist=`<tr>
    <td>${guvi.name}</td>
     <td>${guvi.email}</td>
      <td>${guvi.aadhar}</td>
       <td>${guvi.type}</td>
    </tr>`

    tablebody.innerHTML+=uilist
}



display.prototype.show=functiom(type,displayMessage)
    let message=document.getElementById("showmessage")
    message.innerHTML=`<div class="alert alert-danger" role="alert">
        ${displayMessage}
</div>`


setTimeout(function(){
    message.innerHTML='';
},300)




//main function

let guviform=document.getElementById('registerfoem');
guviform.addEventListener('submit', guviformsubmit)


function guviformsubmit(e){
console.log("form is getting submitted")
let name=document.getElementById('name').value
let email=document.getElementById('email').value
let aadhar=document.getElementById('aadhar').value
let male=document.getElementById('male').value
let female=document.getElementById('female').value


console.log(name,email,aadhar,male,female)
let type;
if(male.checked){
    type=male
}
else if(female.checked){
    type=female

}
e.preventdefault()


let data=new guvi(name,email,aadhar,type)
console.log(data)
let display=new Display();

if(display.validate(data))
{
    display.add(data);
    display.clear()
    display.show('success',"registration is success...!!!")

}
else{
    display.show('error',"registration is failed please fill out the form properly..!!")
}
}




function display(){

}