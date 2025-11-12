// //object shorthand assignment

// let name="noona"
// let age = 17

// let person={
//     name,
//     age
// }

// console.log(person)

// //Destructuring
// let person ={
//     name:"noona",
//     age:20
// }

// // let name = person.name
// // let age = person['age']

// let {name} = person

// console.log(name)

// let array = [1,2,3,4]
// let [a,b] = array

// console.log(a,b)

//spread
// let person={nme:"noona",age:12}

// let person2 ={...person}
// let person3 = person
// console.log(person2)

// let a =[1,2]
// let b = [...a,3]
// console.log(b)

// let c =[...a,...b]
// console.log(c)

//삼항 연산자
let person ={name:"noona" ,age:17}

if(person){
    console.log(person.name)
}else {
    console.log("there is on person")
}

console.log(person?person.name:"there is no person")