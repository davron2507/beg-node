console.log('Dirname orqali foldergacha path', __dirname)
console.log('Filename orqali faylgacha path', __filename)
console.log('Operatsion tizim nomi', process.platform)
console.log(process.argv[1])
let num1 = Number(process.argv[2])
let num2 = Number(process.argv[3])

let sum = num1 + num2
console.log('sum of two num: ', sum)