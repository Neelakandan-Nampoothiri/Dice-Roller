

let values=[];
let images=[];

function RollDice(){
    const numDice=document.getElementById("numDice").value;
    const DiceResult=document.getElementById("DiceResult");
    const DiceImages=document.getElementById("DiceImages");

    let values=[];
    let images=[];

    if(numDice < 1){
        DiceResult.textContent=`Enter Number Greater than 0`

    }

    else{

        for(let i=0 ; i < numDice ; i++){
            let value=Math.floor(Math.random() * 6) + 1;
            values.push(value);
            images.push(`<img src="DiceImages/${value}.png">`);
        }
       
    DiceResult.textContent=values.join(", ");
    DiceImages.innerHTML=images.join("");
    }
}
