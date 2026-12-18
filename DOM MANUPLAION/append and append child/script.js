const card = document.querySelector(".child")
const container = document.querySelector(".container")
let count = 2 
card.addEventListener("click",()=>{
  const newCard = card.cloneNode("true")
  newCard.textContent = count++
  
  container.append(newCard)


})

const h1 = document.createElement("h1")
console.log(h1);

