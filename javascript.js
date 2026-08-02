let display=document.querySelector("input");
let numberBoxes=document.querySelectorAll(".box");
let total="";
numberBoxes.forEach((button)=>{
    button.addEventListener("click",()=>{
        if(button.innerHTML=="="){
            total=eval(total).toString();
            display.value=total;
        }
        else if(button.innerText=="AC"){
            total="";
            display.value=total;
        }
        else if(button.innerText=="C"){
            total=total.slice(0,total.length-1);
            display.value=total;
        }
        else{
            total=total+button.innerText;
            display.value=total;
        }

        
    });
})
