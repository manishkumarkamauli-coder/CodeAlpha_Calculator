let display = document.getElementById("top");
let exp = "";

function press(value){
    exp += value;
    display.innerHTML = exp;
}

function calculate(){
    display.innerHTML = eval(exp);
    exp = display.innerHTML;
}

function clearDisplay(){
    exp = "";
    display.innerHTML = "0";
}