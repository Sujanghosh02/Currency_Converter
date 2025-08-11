const BASE_URL="https://api.frankfurter.app/latest";

const dropdown=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");

//populate dropdowns
for(let select of dropdown){
    for (currCode in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
        if(select.name==="from" && currCode==="USD"){
            newOption.selected="selected";
        }
        else if(select.name==="to" && currCode==="INR"){
            newOption.selected="selected";
        }
            select.append(newOption);
    }
   select.addEventListener("change",(evt)=>{

       updateFlag(evt.target);
});
}

const swapBtn = document.querySelector("#swap-btn");
const fromFlag = document.querySelector(".from img");
const toFlag = document.querySelector(".to img");

// Swap currencies and flags
swapBtn.addEventListener("click", () => {
    let tempCurrency = fromCurr.value;
    fromCurr.value = toCurr.value;
    toCurr.value = tempCurrency;

    // Update flags after swap
    fromFlag.src = `https://flagsapi.com/${countryList[fromCurr.value]}/flat/64.png`;
    toFlag.src = `https://flagsapi.com/${countryList[toCurr.value]}/flat/64.png`;
});

//update flag image based on currency
function updateFlag(element){
let currCode=element.value;
let countryCode=countryList[currCode];
let imgTag=element.parentElement.querySelector("img");
 imgTag.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

//convert currency
btn.addEventListener("click",async(evt)=>{
evt.preventDefault();
let amount=document.querySelector(".amount input");
let amtVal=amount.value;
if(amtVal==="" || amtVal<1){
    amtVal=1;
    amount.value="1";
}

const URL = `${BASE_URL}?amount=${amtVal}&from=${fromCurr.value}&to=${toCurr.value}`;
let response= await fetch(URL);
let data=await response.json();
let rate=data.rates[toCurr.value];
let finalAmount=amtVal*rate;
msg.innerText=`${amtVal} ${fromCurr.value}=${finalAmount} ${toCurr.value}`;
});