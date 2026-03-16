function isValidEmail(email){
let pattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
return pattern.test(email);
}

const validatePassword=(password)=>{
let pattern=/^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$/;
return pattern.test(password);
}

document.getElementById("form").addEventListener("submit",function(e){

e.preventDefault()

let fname=document.getElementById("fname").value
let lname=document.getElementById("lname").value
let email=document.getElementById("email").value
let password=document.getElementById("password").value

if(fname===""){
document.getElementById("fnameError").innerText="First name required"
}

if(lname===""){
document.getElementById("lnameError").innerText="Last name required"
}

if(!isValidEmail(email)){
document.getElementById("emailError").innerText="Invalid email"
}

if(!validatePassword(password)){
document.getElementById("passError").innerText="Password must have 8 chars, 1 uppercase and special char"
}

})