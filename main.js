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
        if(commandLine.textContent.endsWith(' ')) return;
        commandLine.textContent += " " + operButtons[i].textContent + " ";
    })
}
operButtons[7].addEventListener("click", () => {
    if(!commandLine.textContent.endsWith(' ')) return;
    commandLine.textContent += operButtons[7].textContent + " ";
})

delButton.addEventListener("click", () => {
    const length = commandLine.textContent.length;
    if(length == 2) return;
    if(commandLine.textContent.endsWith(" ")) commandLine.textContent = commandLine.textContent.slice(0, -3);
    else commandLine.textContent = commandLine.textContent.slice(0, -1);
})

clearButton.addEventListener("click", () => {
    const linesToDelete = document.querySelectorAll(".deleteable");
    linesToDelete.forEach(element => element.remove())
    commandLine.textContent = "> ";
})

resultBtn.addEventListener("click", () =>{
    const expression = commandLine.textContent;
    if(expression.length == 2) return;
    const string = translateString(expression);
    commandLine.textContent = string;

    if(calcScreen.childElementCount >= 13) calcScreen.removeChild(calcScreen.children[3]);
    const previousLine = document.createElement('p');
    let tempString = expression.split(' ');
    tempString[0] = "  ";
    previousLine.textContent = tempString.join('');
    previousLine.className = "deleteable";
    calcScreen.insertBefore(previousLine, commandLine);
});