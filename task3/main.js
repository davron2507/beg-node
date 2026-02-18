
const fs = require('fs/promises')
const path = require('path')
const os = require('os')


async function task3 (){
    try{
        await fs.writeFile('hello.txt', 'Hello node.js')
        let data = await fs.readFile(path.join(__dirname, 'hello.txt'), 'utf-8')
        console.log(data)


    } catch(err){
        console.log(err)
    }

}
console.log(os.platform())
console.log(os.arch())

task3()