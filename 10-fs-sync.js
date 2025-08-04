//synchronous ones
//the below syntax is called destructuring
const {readFileSync,writeFileSync}=require('fs')

const first=readFileSync('./content/first.txt','utf8')
const second=readFileSync('./content/second.txt','utf8')
//console.log(first,second)

//if the file is not there node will create one,if present will rewrite

writeFileSync('./content/result-sync.txt',`here is the result ${first,second}`,{flag:'a'})
/*
Don't overwrite the existing content.

Append the new content to the end of the file.
 */