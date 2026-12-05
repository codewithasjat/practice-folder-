const input = document.querySelector("#input");

const callApi = (e) => {
  console.log("Calling API",e.target.value);
};
input.addEventListener("input", callApi);


const debounce = (funct, wait)=>{
    return (e)=>{
        console.log(e);
        funct()
    }

}

const debouncedCallApi = debounce(callApi , 500)
console.log(debouncedCallApi);