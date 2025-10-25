function getdata() {
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");
    if (dollar == "") {
        result.innerHTML = "Please, Enter Data!";
        return false;
    }
    else if (isNaN(dollar)) {
        result.innerHTML = "Please, Enter Number!";
        return false;
    }
    else if (dollar <= 0) {
        result.innerHTML = "The Amount Should Be Postive!";
        return false;
    }
    else {
        result.innerHTML = dollar * 50 + " " + "LE";
        return false;
    }
}