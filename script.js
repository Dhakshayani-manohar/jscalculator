document.addEventListener("DOMContentLoaded", () => {
  const calculator = document.getElementById("calculator");
  const display = document.getElementById("display");

  let firstValue = "";
  let operator = "";
  let SecondValue = false;

  calculator.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const value = btn.innerText;

    // clear button
    if (btn.matches(".clear")) {
      display.value = "0";
      firstValue = "";
      operator = "";
      SecondValue = false;
      return;
    }

    // number button
    if (btn.matches(".press")) {
      if (display.value === "0" || SecondValue) {
        display.value = value;
        SecondValue = false;
      } else {
        display.value = display.value + value;
      }
      return;
    }

    // operator function
    if (
      btn.matches(".add") ||  btn.matches(".sub") ||  btn.matches(".mul") || btn.matches(".div")
      ) {
      operator = value;
      display.value += " " + value + " ";
      return;
    }



  //  equal button


    if (btn.matches(".equal")) {
      const exp = display.value;

      if( exp.includes("+")){
         const [a, b] = exp.split("+");
         display.value = +a + +b;
      } else if(exp.includes("-")){
        const[a,b] = exp.split("-");
        display.value = +a - +b;
      }else if(exp.includes("×")){
        const[a,b] = exp.split("×");
        display.value = +a * +b;
      }else if(exp.includes("÷")){
        const[a,b] = exp.split("÷");
        display.value = b != 0 ? +a / +b :"Error";
      }
       return;
    }
   
    // calculate button

    if(btn.id ==="total"){
      const exp = display.value;

      if( exp.includes("+")){
         const [a, b] = exp.split("+");
         display.value = +a + +b;
      } else if(exp.includes("-")){
        const[a,b] = exp.split("-");
        display.value = +a - +b;
      }else if(exp.includes("×")){
        const[a,b] = exp.split("×");
        display.value = +a * +b;
      }else if(exp.includes("÷")){
        const[a,b] = exp.split("÷");
        display.value = b != 0 ? +a / +b :"Error";
      }
       return;
    }

   // square button
    if (btn.matches(".square")) {
      display.value = display.value * display.value;
      return;
    }

    // cube button
    if (btn.matches(".cube")) {
      display.value = display.value * display.value * display.value;
      return;
    }
  });
});






