const inputElement = document.querySelector("input")
const span = document.querySelector("h2 span")

const callApi = function (e){
    console.log("calling api" , e.target.value);

}

inputElement.addEventListener("input",callApi)

document.addEventListener("mouseover", ()=>{
    span.innerText = ++span.innerText
})

function throttle (func , delay){
   return ()=>{
    
   }
}