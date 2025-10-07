function showMessage(input, message, type) {
    const error = input.parentNode.querySelector(".error");
    error.innerText = message;
    info.classList.remove("success", "error");
    info.classList.add(type ? "success" : "error");
    return type;
}


function showError(input, msg){
    const info=input.parentElement;
    info.className="info error";
    const small=info.querySelector("small");
    small.innerText = msg;
}

let popup=document.getElementById("popup");

function openpopup(){
    popup.classList.add("open-popup");
}

function closepopup(){
    popup.classList.remove("open-popup");
}

function showSuccess(input){
    const info=input.parentElement;
    info.className="info success";
}

function removeCity(){
    var list = document.getElementById("city");
    var elementToDelete = "New York";
    var elementToReplace = "Gatineau";

    for (var i = 0; i < list.options.length; i++){
        if(list.options[i].text === elementToDelete){
            list.remove(i);
            var newOption = document.createElement("option");
            newOption.text = elementToReplace;
            newOption.value = " Gatineau";
            list.add(newOption);
            break;
        }
    }

    const button = document.getElementById("remove");
    button.style.display = 'none';
}

function popupInfo(){
    const fullName = form.elements["fullName"].value;
    const email = form.elements["email"].value;
    const password = form.elements["password"].value;
    const postcode = form.elements["postcode"].value;
    const city = form.elements["city"].value;

    const popupInfo = document.getElementById("infopop");
    popupInfo.innerHTML = 
    `<p><b>Name:</b> ${fullName}</p>
    <p><b>Email:</b> ${email}</p>
    <p><b>Password:</b> ${password}</p>
    <p><b>City:</b>${city}</p>
    <p><b>Postal Code:</b> ${postcode}</p>`;
}

const hidePwd = document.querySelector("#hidePwd");
const password = document.querySelector("#password");

hidePwd.onclick = function(){
    if(password.type=="password"){
        password.type="text";
        hidePwd.src="show.jpg"
    }
    else{
        password.type="password";
        hidePwd.src="hide.jpg"
    }
}

const hideCPwd = document.querySelector("#hideCPwd");
const cpassword = document.querySelector("#cpassword");

hideCPwd.onclick = function(){
    if(cpassword.type=="password"){
        cpassword.type="text";
        hideCPwd.src="show.jpg"
    }
    else{
        cpassword.type="password";
        hideCPwd.src="hide.jpg"
    }
}


function hasValue(input, msg){
    if(input.value === ""){
        return showError(input, msg);
    }

    showSuccess(input);
    return true;
}

function validateSelect(input, msg){
    if(input.value === "select"){
        return showError(input, msg);
    }

    showSuccess(input);
    return true;
}

function validatePassword(input, msg){
    if(!hasValue(input, msg)){
        return false;
    }

    const passwordRegex = /^(?=.*\d)(?=.*[A-Z])(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{6,}$/;
    const password = input.value;

    if(!passwordRegex.test(password)){
        return showError(input, "Invalid password");
    }

    showSuccess(input);
    return true;
}

function validatePostCode(input, msg){
    if(!hasValue(input, msg)){
        return false;
    }

    const postcodeRegex = /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z][ -]?\d[ABCEGHJ-NPRSTV-Z]\d$|(^\d{5}$)|(^\d{5}-\d{4}$)/i ;
    const postcode = input.value.trim();
    
    if (!postcodeRegex.test(postcode)) {
      return showError(input, "Invalid postal code");
    }

    showSuccess(input);
    return true;
}

function validateEmail(input, msg) {
    if (!hasValue(input, msg)) {
        return false;
    }

    const emailRegex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    const email = input.value;


    if (!emailRegex.test(email)) {
        return showError(input, "Invalid email address");
    }
  
    showSuccess(input);
    return true;
  }

  function downloadFile(){
    const fullName = form.elements["fullName"].value;
    const email = form.elements["email"].value;
    const password = form.elements["password"].value;
    const postcode = form.elements["postcode"].value;
    const city = form.elements["city"].value;

    const text = 
    `Name: ${fullName}
    Email: ${email}
    Password: ${password}
    City: ${city}
    Postal Code: ${postcode}`;

    const blob = new Blob([text], {type: "text/plain"});
    const url = URL.createObjectURL(blob);
    
       const a = document.createElement("a");
       a.href = url;
       a.download = "DALBAH_data.txt";
       document.body.appendChild(a);
       a.click();
    
       URL.revokeObjectURL(url);
       document.body.removeChild(a);
  }

  const form = document.querySelector("form");

  const NAME_REQUIRED = "Full name is required";
  const EMAIL_REQUIRED = "Email address is required";
  const EMAIL_INVALID = "Please enter a valid email address";
  const PASSWORD_REQUIRED = "Password is required";
  const CPASSWORD_REQUIRED = "Password confirmation is required";
  const PASSWORD_MATCHING_ERROR = "Password does not match";
  const POSTCODE_REQUIRED = "Postal code is required";
  const POSTCODE_INVALID = "Please enter a valid Canadian postal code";
  const CITY_REQUIRED = "City selection is required";

  form.addEventListener("submit", function(e){
    e.preventDefault();

    let nameValid = hasValue(form.elements["fullName"], NAME_REQUIRED);
    let emailValid = validateEmail(form.elements["email"], EMAIL_REQUIRED, EMAIL_INVALID);
    let passwordValid = validatePassword(form.elements["password"], PASSWORD_REQUIRED);
    let cpasswordValid = validatePassword(form.elements["cpassword"], CPASSWORD_REQUIRED);
    let postcodeValid = validatePostCode(form.elements["postcode"], POSTCODE_REQUIRED, POSTCODE_INVALID);
    let cityValid = validateSelect(form.elements["city"], CITY_REQUIRED);

    if(form.elements["password"].value !== form.elements["cpassword"].value){
        cpasswordValid = showError(form.elements["cpassword"], PASSWORD_MATCHING_ERROR);
    }


    if(
        nameValid && 
        emailValid &&
        passwordValid &&
        cpasswordValid &&
        postcodeValid &&
        cityValid
    ) {
        popupInfo();
        openpopup();
    } else {
        closepopup();
    }
});
