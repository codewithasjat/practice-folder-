// const resolvebtn = document.querySelector(".first")
// const rejectbtn = document.querySelector(".second")

// const p = new Promise ((resolve , reject)=> {

//   resolvebtn.addEventListener("click",()=>{
//     resolve("resolve")
//   })
//   rejectbtn.addEventListener("click",()=>{
//     reject("reject")
//   })

// })
// p.then((data)=>{
// console.log(data);
// return "asjat"
// }).then((data)=>{
// console.log(data);
// }).catch((err)=>{
// console.log(err);
// })



// solving call back hell using promises

function makehttprequest(method,url){
const xhr = new XMLHttpRequest()
xhr.responseType = "json"

const p = new Promise((resolve,reject)=>{

xhr.addEventListener("load",()=>{
  resolve (xhr.response)
})

xhr.addEventListener("error",()=>{
  reject(xhr.response)
})



})
xhr.open(method,url)
xhr.send()
return p

}

makehttprequest("GET","https://jsonplaceholder.typicode.com/users/1")

// .then((data)=>{
//   console.log(data);
//   return data
// }).then((data)=>{
// console.log(data.id);
// return data
// }).then((data)=>{
// console.log(data.address);
// })

.then((data)=>{
console.log("USER:",data);
return makehttprequest("GET",`https://jsonplaceholder.typicode.com/posts?userId= ${data.id}`)
}).then((posts)=>{
console.log("posts:",posts);
})










