/*// PROJECT 1: Fruit Counter
console.log("=== FRUIT COUNTER ===")

let fruits = ["apple", "banana", "apple", "orange", "banana", "banana"]
let fruitCount = {} // Our empty "scoreboard"

// Your task: Fill in the loop
for(let fruit of fruits) {
    if(fruitCount[fruit]){// so if fruit is apple so this condition here is saying  //fruitcount{apple} in first drawe of the box store it there in cause of else block //the the loop runs again to banana new drawer in same box of fruitcount then loop //runs again apple have seen this item store it in drawer one and so on?
        fruitCount[fruit] = fruitCount[fruit] + 1
    } else {
        fruitCount[fruit] = 1
    }
    // Question: What should happen here?
    // If fruitCount[fruit] exists, add 1
    // If not, set it to 1
}
console.log("Fruit counts:", fruitCount)
// Should show: {apple: 2, banana: 3, orange: 1}*/

/*// PROJECT 2: Grade Tracker
console.log("=== GRADE TRACKER ===")

let grades = [
    {name: "Alice", grade: "A"},
    {name: "Bob", grade: "B"},
    {name: "Alice", grade: "A"},
    {name: "Charlie", grade: "C"},
    {name: "Alice", grade: "B"}
]
let gradeCount = {}
for(let row of grades){
    if(gradeCount[row.grade]){
        gradeCount[row.grade] = gradeCount[row.grade] + 1
    } else {
        gradeCount[row.grade] = 1
    }
} console.log("gradeCount: ", gradeCount )

// Task: Count how many of EACH grade
// gradeCount should end up as: {A: 2, B: 2, C: 1}

// Hint: You're counting grades, not names
// So look at each student.grade*/

/* // PROJECT 3: Letter Counter (Simplified)
console.log("=== LETTER COUNTER ===")

let word = "programming"
let letterCount = {}

// Task: Count each letter in "programming"
// Should give: {p:1, r:2, o:1, g:2, a:1, m:2, i:1, n:1}

for(let letter of word){
    if(letterCount[letter]){
        letterCount[letter] = letterCount[letter] + 1
    } else {
        letterCount[letter] = 1 
    }
}

console.log("Letter counts:", letterCount)*/

/*let biggest = 0
let  mostFrequentLetter = ""

let scores = { alice: 85, bob: 92, charlie: 78, diana: 92 }

for(let score in scores){
    if(scores[score] > biggest){
        biggest = scores[score] 
        mostFrequentLetter = score
    }
    console.log(`Most frequent: ${mostFrequentLetter} (appears ${biggest} times)`)
}
// i dont think the logic is were its going wrong, but understanding?
// Your task: Find who has the highest score
// (Handle ties if you want a challenge!)
*/


const coins = [
   
    {name: "adha-paise", value: 0.50}, 
    {name: "anna", value: 0.25},
     {name: "rupees", value: 1.00},
    {name: "paise", value: 0.01}
]

//function findLargestCoinThatFits(amount) {
  //  let biggestamount = null
     
    //for(let coin of coins){
      //  if(coin.value <= amount && coin.value > biggestamount){//here 1 is eliminated
       //     console.log("Does it fit?", coin.value <= amount)
        //    biggestamount = coin.value
          //  console.log(biggestamount)
            
        //}
    //}
//}   
//findLargestCoinThatFits(0.63);//😭😵‍💫😶‍🌫️😭




// Your code here
// Should return {name: "adha-paise", value: 0.50} for amount = 0.63

/*function findLargestCoinThatFits(amount) {
    let biggestamount = null  // Start with 0 (smallest possible)
    
    for(let coin of coins) {
        console.log(`Checking ${coin.name} (${coin.value})...`)
        
         if(biggestamount === null || coin.value > biggestamount.value) {
            console.log(`✓ New best: ${coin.value} (was ${biggestamount})`)
            biggestamount = coin
        } else {
            console.log(`✗ Not better or doesn't fit`)
        }
    }
    
    console.log(`Final result: ${biggestamount}`)
    return biggestamount
}
const coin = findLargestCoinThatFits(0.63)
console.log("Coin object:", coin) 

while(amount > 0) {
    const coin = findLargestCoinThatFits(amount)
    if(coin === null) break  // No coin fits (shouldn't happen)
    
    let count = Math.floor(amount / coin.value)  // Use coin.value
    amount = amount - (count * coin.value)
    
    console.log(`Used ${count} x ${coin.name}`)
}*/

/* function findcoinThatFits(amount) {
    let bestCoin = null
    
    for(let coin of coins) {
        console.log(`Checking ${coin.name} (${coin.value})...`)
        
        if(coin.value <= amount) {  // Coin fits
            if(bestCoin === null) {
                // First coin that fits
                console.log(`✓ First fitting coin: ${coin.name}`)
                bestCoin = coin
            } else if(coin.value > bestCoin.value) {
                // Found a larger coin that fits
                console.log(`✓ Larger coin found: ${coin.name}`)
                bestCoin = coin
            }
        }
    }
    
    return bestCoin
}

let amount = 0.63
console.log("Starting amount:", amount)

while(amount > 0) {
    console.log("\n=== New While Iteration ===")
    console.log("Current amount:", amount)
    
    const coin = findcoinThatFits(amount)
    console.log("Chosen coin:", coin)
    
    if(coin === null) {
        console.log("No coin fits! Breaking.")
        break
    }
    
    let count = Math.floor(amount / coin.value)
    console.log(`Can use ${count} of ${coin.name}`)
    
    amount = amount - (count * coin.value)
    console.log("New amount:", amount)
    
    console.log(`Used ${count} x ${coin.name}`)
} */

// Project 3 Alternative: "Time Slot Fitter

const shows = [60, 45, 30, 25, 20, 15, 10] // minutes
let timeSlot = 120 // minutes total

let newarray = []

function scheduleShows(timeSlot, shows) {
    let leastShowTime = null // after evey loop least count in null 

    for(let show of shows){ 
        if(show <= timeSlot){ // 60 <= 120 true 2nd 45 <=120 true
            if(leastShowTime === null || show < leastShowTime ){ // null = null || 60 < (null= 0) true 2nd 60 = null ? || 45 < 60 true                          
                leastShowTime = show // leastshowtime = 60  2nd leastshowtime = 45 
            }
        }
    }
    if(leastShowTime !== null) {
        // Remove the used show
        const index = shows.indexOf(leastShowTime)// index = index of 10 in shows
        shows.splice(index, 1) // 1 is no. of element to remove from shows
    } 

    console.log("new least show time:", leastShowTime)
    return leastShowTime // number
}

while(timeSlot > 0){
    let time = scheduleShows(timeSlot, shows)
    
    if(time === null) { // when time 10 === null F??? OR last loop when the show array has no item?
        console.log("No show fits in remaining time:", timeSlot)
        break  // ← THIS stops infinite loop! 
    }
    
    timeSlot = timeSlot - time
    console.log(`takes ${time} (${timeSlot} left)`)
}




















