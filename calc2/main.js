const calculater = document.getElementById('calculater');
const display = document.getElementById('display');
let expr = '';
const Parser = window.exprEval.Parser;
const parser = new Parser();

calculater.addEventListener('click',e =>{
   if(e.target.nodeName == "BUTTON")
    { switch (e.target.textContent) {
       case 'C': clear();
        break;
        case 'Del': DeleteOne();
         break;
         case '=': evaluate();
          break;
          default: addTodisplay(e.target.textContent)
         }
         } 
        } )

function clear(){
  expr = '';
  display.textContent = "";
}

function addTodisplay(value){
  expr += value;
display.textContent = display.textContent + value;
}

function DeleteOne(){
  expr = expr.slice(0, -1); 
  display.textContent = expr || '0';
}

function evaluate() {
  try {
    const result = parser.evaluate(expr);
    expr = result.toString();
    display.textContent = expr;
  } catch {
    display.textContent = 'Error';
    
  }
}

let isChanged = false;

function change() {
    if (isChanged) {
        document.body.style.backgroundColor = 'white';
        isChanged = false;
    } else {
        document.body.style.backgroundColor = '#993';
        isChanged = true;
    }
}


