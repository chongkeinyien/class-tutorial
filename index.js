// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();


class User {
  constructor(firstName,lastName,age){
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }
}

const user = new User("John","Doe",25)
console.log(`First name: ${user.firstName}`)
console.log(`Last Name: ${user.lastName}`)
console.log(`Age: ${user.age}`)
