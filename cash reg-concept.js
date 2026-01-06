//get deep inot things you want to get in not someone 
//who told you to get in
//let result_float = 0.1 + 0.2; //!== 0.3 
// js quirk why? bianary system 2 as base 
//console.log(result_float);

/*//p-1 Exact change calculator
let btn = document.getElementById("btn")
let priceinput = document.getElementById("price-input")
let cashinput = document.getElementById("cash-input")
let exchangedisplay = document.getElementById("exchange-display")

btn.addEventListener("click", getvalues)

let result = 0 

//function getvalues(){
 //   let price = priceinput.value
  //  let cash =cashinput.value
  //  if( price === "" && cash === ""){
  //      exchangedisplay.innerHTML = `<h3 style="color:red;">Please enter price and cash!</h3>`
  //      return
  //  } 
  //  //console.log(cash - price)
   // price = Number(price.replace(/\./,""))
  //  cash = Number(cash.replace(/\./,""))
   // if(price === 0 || cash === 0 ){
   //     exchangedisplay.innerHTML = `<h3 style="color:red;">Price and cash can't be less than 0 !</h3>`
    //    return
  //  } else{
    //0.1 + 0.2 !== 0.3 carefull #js-quirk, js follows binary system 2 thus base as 2 
   // result = cash - price
   // exchangedisplay.innerHTML = "Exchange: " + result
   // }}

   function getvalues(){

    let price = Number(priceinput.value)
    let cash = Number(cashinput.value)
    if( price === ""  ||  cash === ""){// here price when price is entred nothing the js think its 0?
        exchangedisplay.innerHTML = `<h3 style="color:red;">Please enter price and cash!</h3>`
        return
    } 
    if(price <= 0 || cash <= 0 ){
       exchangedisplay.innerHTML = `<h3 style="color:red;">Price and cash can't be less than 0 !</h3>`
       return
    } else if(cash < price){
       exchangedisplay.innerHTML = `<h3 style="color:red;">insufficient cash!</h3>`
       return
    }
    const pricee = parseFloat("1.99abc") // = NaN
    console.log(pricee)      
    
    let roundprice = Math.round(price * 100)
    let roundcash = Math.round(cash * 100)
    result = roundcash - roundprice
    console.log(result/100)
}*/

/*//p-2 Currency Converter Basics
let input = document.getElementById("input")
let select = document.getElementById("select")
let btn = document.getElementById("btn")
let display =  document.getElementById("display")

btn.addEventListener("click" , getvalues )

// 1 rupee = 100 paise
// 1 anna = 25paise

let currencys = [
    {name: "five_rupee", value: 5.00},
    {name: "rupees", value: 1.00},
    {name: "adha-paise", value: 0.50}, 
    {name: "anna", value: 0.25},
    {name: "paise", value: 0.01},
    
   ]
   //function getvalues(){
  // let amount = Number(input.value)
 //without array 
 //  let rupee = Math.floor(amount/ 1.00)
 //  amount = amount - rupee * 1.00 
 //  let adha_aanna = Math.floor(amount/ 0.50 )
 //  amount = amount - adha_aanna * 0.50
 //  let anna = Math.floor(amount / 0.25) 
 //  amount =  amount - anna* 0.25 
 //  let paise = Math.floor(amount / 0.01)
 //  amount = amount - paise * 0.01 
 //  console.log(rupee, adha_aanna,anna,paise)}


function getvalues(){
   let amount = Number(input.value)

   for(let curr of currencys){ //let amount = 1.50 
      let currvalue = Math.floor(amount / curr.value)// 1.50 / 1 = 1.50 => math floor(1)
      if(currvalue > 0){
         amount = amount - (currvalue* curr.value)
         let newp = document.createElement("p")
         newp.textContent = `${currvalue} x ${curr.name}`
         display.appendChild(newp)
      }
   }
}*/

//p-3 Greedy Algorithm ( => JUST USE WHILE LOOP INSTRAD OF FOR...OF)
let input = document.getElementById("input")
let btn = document.getElementById("btn")
let display =  document.getElementById("display")

let currencys = [
    {name: "paise", value: 0.01},
    {name: "adha-paise", value: 0.50}, 
    {name: "rupees", value: 1.00},
    {name: "anna", value: 0.25},
    {name: "five-rupee", value: 5.00},
    {name: "ten-rupee", value: 10.00}    
   ]

btn.addEventListener( "click", getvalues)

/*function getvalues(){
   let amount = Number(input.value)

   let coin = 0
   var total = 0

   while(amount > 0){ 
      console.log(amount)
      
      for(let curr of currencys){ //let amount = 1.75 
         
         let currvalue = Math.floor(amount / curr.value)// 1.75 / 1 = 1.75 => math floor(1)
          console.log(currvalue)
          
          if(currvalue > 0){
            amount = amount - (currvalue* curr.value)

            amount < curr.value // only this line was missing => called invariant
            // invariant: Something that is true at the start 
            // AND remains true after every step of the algorithm
//After processing a coin, the remaining amount is smaller than that coin’s value.

//if	“Should I perform this action now?”
//while	“Should I keep running?”
//invariant	“Is the algorithm still valid?”

            //let newp = document.createElement("p")
            //newp.textContent = `${currvalue} x ${curr.name}`
            //display.appendChild(newp)
         }
         if(curr.value > coin){
            coin = curr.value
            console.log(coin)
         }
      }
   }
}*/

function getvalues(){
   let amount = Number(input.value)// let amount = 1.78

   while(amount > 0) { // 1.75 > 0 true run th loop 
    // STEP 1: Find which coin to use
   
    let coinToUse = null// <= why?  if(show <= timeSlot && show < leastShowTime) {
    // First iteration: cointouse  = undefined
    // curr < undefined → What happens?
    //In JavaScript: 10 < undefined = false (undefined becomes NaN, any comparison with NaN is false
    //if(show <= timeSlot && show < leastShowTime) {
    // First iteration: leastShowTime = undefined
    // nothing would ever be selected
    
    
    for(let curr of currencys) { 
        if(curr.value <= amount) {  // Coin fits! 0.01 <= 1.78 yes run the loop 
            if(coinToUse === null || curr.value > coinToUse.value) { // null = null true or 0.01 > null = 0 
                coinToUse = curr // so cointouse = 0.01 
               } 
            }
         }
// run again if 0.50 < 1,75 true the if 0.01 === 0 f or 0.50 > 0.01 true 
// cointouse = 0.50 lets go to 4th value 0.25 <= 1.75 t then if 1.00 === 0 f or 0.25 > 1 f calue remains 1 

    if(coinToUse !== null) {
        let count = Math.floor(amount / coinToUse.value)
        amount = amount - (count * coinToUse.value)
        console.log(`Used ${count} × ${coinToUse.name}`)
      }
   }
} 

