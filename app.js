const BASE_URL="https://latest.currency-api.pages.dev/v1/currencies";


const dropdown= document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");

for( let select of dropdown){
for ( let Currcode in countryList){
   let newoption=document.createElement("option");
   newoption.innerText=Currcode;
   newoption.value=Currcode;
   if(select.name=="from"&& Currcode=="USD"){
     newoption.selected="selected";
   }
   else if(select.name=="to"&& Currcode=="INR"){
     newoption.selected="selected";
   }
   select.append(newoption);
    
}
select.addEventListener("change",(evt)=>{
    updateflag(evt.target);
});
}

const updateflag =(element)=>{
    let Currcode=element.value;
    let countrycode=countryList[Currcode];
    let newSrc=`https://flagsapi.com/${countrycode}/flat/64.png`;
 let img=element.parentElement.querySelector("img");
 img.src=newSrc;  
}

 
btn.addEventListener("click",  (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

const updateExchangeRate=async()=>{
   let amount = document.querySelector(".amount input");
  let amtval = amount.value;

  if (amtval === "" || amtval < 1) {
    amtval = 1;
    amount.value = "1";
  }

  const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
  let response = await fetch(URL);

  if (!response.ok) {
    msg.innerText = "Error fetching data!";
    return;
  }

  let data = await response.json();
  let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

  let finalAmount = amtval * rate;
  msg.innerText = `${amtval} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
}
Window.addEventListener("Load",()=>{
  updateExchangeRate();

})



