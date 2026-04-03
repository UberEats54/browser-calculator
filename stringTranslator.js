import { add } from './operations.js';
import { subtract } from './operations.js';
import { multiply } from './operations.js';
import { divide } from './operations.js';
import { power } from './operations.js';
import { squareRoot } from './operations.js';

export function translateString(string){
    let expression = string.split(' ');

    if(expression.includes('^') || expression.includes('√')){
        for(let i = expression.length-1; i > 0; i--){
            if(expression[i] == '^' || expression[i] == '√'){
                placeResult(expression[i], expression, i);
            }
        }
    }
    if(expression.includes('*') || expression.includes('/')){
        for(let i = 0; i < expression.length; i++){
            if(expression[i] == '*' || expression[i] == '/'){
                placeResult(expression[i], expression, i);
                i = 0;
            }
        }
    }
    if(expression.includes('+') || expression.includes('-')){
        for(let i = 0; i < expression.length; i++){
            if(expression[i] == '+' || expression[i] == '-'){
                placeResult(expression[i], expression, i);
                i = 0;
            }
        }
    }
    expression.splice(1, 0, " ");
    return expression.join('');
}

function placeResult(operator, expression, position){
    const num1 = parseFloat(expression[position-1]);
    const num2 = parseFloat(expression[position+1]);

    const map = {
        '^' : power(num1, num2),
        '*' : multiply(num1, num2),
        '/' : divide(num1, num2),
        '+' : add(num1, num2),
        '-' : subtract(num1, num2),
        '√' : squareRoot(num2),
    };

    const res = map[operator] ?? 0;

    expression[position] = res;
    if(operator == '√'){
        expression.splice(position+1, 1);
    }
    else{
        expression.splice(position+1, 1);
        expression.splice(position-1, 1);
    }
}