// const names=require('./04-names.cjs')
// console.log(names)

// const sayHi=require('./05-utils.cjs')
// const data=require('./06-alternative-flavour.cjs')

// console.log(data)

// sayHi(names.john);
// sayHi('nandan')

//require('./7-mind-grenade.cjs')
const os =require('os')
//info about current user
const user=os.userInfo()
console.log(user)

//method to return system uptime in seconds\

const currentUser={
    name:os.type(),
    release:os.release(),
    totalMem:os.totalmem(),
    freeMem:os.freemem()
}
console.log(currentUser)