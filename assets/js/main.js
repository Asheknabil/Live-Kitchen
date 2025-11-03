 var submit = document.getElementById('submit');

    console.log(submit);

 function calculator(operator){
    var Fnumber = Number(document.getElementById('fnumber').value);
    var Snumber = Number(document.getElementById('lnumber').value);
    var result;
    switch(operator){
        case '+':
        result = Fnumber + Snumber;
        break;
         case '-':
        result = Fnumber - Snumber;
        break;
         case '*':
        result = Fnumber * Snumber;
        break;
         case '/':
        result = Fnumber / Snumber;
        break;
         case '%':
        result = Fnumber % Snumber;
        break;
        default:
        result = "result not found";
        break;
    }
    document.getElementById('output').value = result;
 }

 submit.onclick = function(){
    var store = document.getElementById('operator').value;
    calculator(store)
 }