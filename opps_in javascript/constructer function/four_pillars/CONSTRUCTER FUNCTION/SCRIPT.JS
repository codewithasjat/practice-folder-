// function getage(){
//   return(this.age);
// }

// function getuserAge(firstName,LastName,age){
//   const user ={
//      firstName,
//      LastName,
//      age,
//      getage
//   }

//   return user

// }

// const result1 = getuserAge("asjat","bagwan",23)
// console.log(result1);
// console.log(result1.getage());

// new keyword


// //secod part
function user1(firstName , LastName ,age){

  this.firstName = firstName
  this.LastName = LastName
  this.age = age

  user1.prototype.getuserage = function(){
    return new Date().getFullYear() - this.age;

  }
  user1.prototype.username = function(){
    return `${this.LastName} is software developer`

  }

}

const result = new user1("asjat","bagwan",34)
console.log(result.getuserage());
console.log(result.username());