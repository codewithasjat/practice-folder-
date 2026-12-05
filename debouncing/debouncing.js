const input = document.querySelector("#input");

const callApi = (e) => {
  console.log("Calling API",e.target.value);
};
input.addEventListener("input", callApi);

// to solve above problem we need debouncing so that multipla api call should not be passed 


const debounce = (funct, wait)=>{
    return (e)=>{
        console.log(e);
        funct()
    }

}

const debouncedCallApi = debounce(debounce , 500)
console.log(debouncedCallApi);
