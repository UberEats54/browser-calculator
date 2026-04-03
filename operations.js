export function add(num1, num2){
    return num1+num2;
}

export function subtract(num1, num2){
    return num1-num2;
}

export function multiply(num1, num2){
    return num1*num2;
}

export function divide(num1, num2){
    if(num2 == 0) return "ERROR";
    return num1/num2;
}

export function power(num1, num2){
    return Math.pow(num1, num2);
}

export function squareRoot(num1){
    return Math.sqrt(num1);
}