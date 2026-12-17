

//  function makeHttpRequest() {

//      fetch("https://httpbin.org/delay/3")
//     .then((res)=>{
//      return res.json()
//     }).then((data)=>{
//      console.log(data)
//     })
    
//     console.log("misba")
//  }
//  makeHttpRequest()


async function makeHttpRequest() {
    const user = await fetch("https://httpbin.org/delay/3")
    const result = await user.json()
    console.log(result);
    
}

makeHttpRequest()



 