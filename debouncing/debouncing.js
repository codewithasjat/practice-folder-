const input = document.querySelector("#input");

const callApi =   (e) =>  {
  console.log("Calling API",e.target.value);
};

// to solve above problem we need debouncing so that multipla api call should not be passed 


const debounce = (funct, wait)=>{

    let timer;

    return (e)=>{
       clearTimeout(timer)
          
         timer =  setTimeout(()=>{funct(e)},wait)

    }

}

const debouncedCallApi = debounce(callApi , 500)
input.addEventListener("input", debouncedCallApi);

