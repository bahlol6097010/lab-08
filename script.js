document.querySelector("form").addEventListener("submit",function(e){
        let valid=true;

    const name=document.getElementById("name");
    const country=document.getElementById("country")
    const email=document.getElementById("email");
    const password=document.getElementById("password");

    function invalid(field, cond){
    if(cond){
        field.style.backgroundColor = "lightcoral";
    valid=false;
    }
    else{
        field.style.backgroundColor = ""

    }
}


    const numName=/\d/.test(name.value);
    invalid(name, numName);

    const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    invalid(email, !emailRegex.test(email.value));




    invalid(password,password.value.length < 6);

    if(!valid){
    e.preventDefault();
}

})