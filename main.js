import { translateString } from './stringTranslator.js';

const commandLine = document.querySelector("#commandLine");
const calcScreen = document.querySelector("#calcScreen");
const resultBtn = document.querySelector("#result");
const numButtons = document.querySelectorAll("#numbers > button");
const operButtons = document.querySelectorAll("#operations > button");
const delButton = document.querySelector("#del");
const clearButton = document.querySelector("#ac");

// Button functions
for(let i = 0; i < 11; i++){
    numButtons[i].addEventListener("click", () => {
        commandLine.textContent += numButtons[i].textContent;
    })
}

for(let i = 2; i < 7; i++){
    operButtons[i].addEventListener("click", () => {
        commandLine.textContent += " " + operButtons[i].textContent + " ";
    })
}
operButtons[7].addEventListener("click", () => {
    commandLine.textContent += operButtons[7].textContent + " ";
})

delButton.addEventListener("click", () => {
    const length = commandLine.textContent.length;
    if(length == 2) return;
    if(commandLine.textContent.endsWith(" ")) commandLine.textContent = commandLine.textContent.slice(0, -3);
    else commandLine.textContent = commandLine.textContent.slice(0, -1);
})

resultBtn.addEventListener("click", () =>{
    const expression = commandLine.textContent;
    const string = translateString(expression);
    commandLine.textContent = string;

    if(calcScreen.childElementCount >= 16) calcScreen.removeChild(calcScreen.children[0]);
    const previousLine = document.createElement('p');
    let tempString = expression.split(' ');
    tempString[0] = "   ";
    previousLine.textContent = tempString.join('');
    calcScreen.insertBefore(previousLine, commandLine);
});