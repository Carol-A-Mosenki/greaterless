const num1 = document.getElementById("input1");
const num2 = document.getElementById("input2");

function biggerSmaller(num1, num2){

    const firstNum = Number(num1.value);
    const secNum = Number(num2.value);

    if(firstNum >= secNum){
       alert (firstNum + " is greater than " + secNum);
       return;
    } else {
        alert (firstNum + " is less than " + secNum)};
        return;

}
