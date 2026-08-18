<<<<<<< HEAD
// const result = document.getElementById("re")

// let prices = [200, 400, 600, 800 ]
// const tax = prices.filter(prices => prices == 600)
// result.textContent =(`${tax}`)

// let prices = [200, 400, 600, 800 ]
// const tax = prices.reduce((sum, prices) => sum + prices, 0)
// result.textContent =(`${tax}`)


// function addTax(prices){
//     return prices * 2
// }
// const total = prices.map(addTax)
// console.log(total)



// const Try = function(name) {
//     console.log(name)
// }
// console.log(Try("blue"))

// const Try = (name) => {
//     console.log(name)
// }
// console.log(Try("blue"))



// const student = {
//     name: "destiny",
//     age: "45",
//     course: "computer",
//     level: "intermediate",
//     greet: function () {console.log(` Goodmorning ${this.name}`)}
// }
// const student2 = {
//     name: "blue",
//     age: "39",
//     course: "computer",
//     level: "pro"
// }
// console.log(student);
// console.log(student2);
// console.log(student.name);
// console.log(student.age);
// console.log(student.course);
// console.log(student.level);
// student.greet()



// *************************************
//            Constructor
// *************************************

// function student(name, age, job) {
//     this.name = name
//     this.age = age
//     this.job = job
// }
// let student1 = new student("david", 25, "developer")
// console.log(student1)
// let student2 = new student("anthony", 16, "student")
// console.log(student2)



// ***********************************************
//                      CLASS
// ***********************************************
// class product {
//     static count = 0
//     static level = "beginner"
//     constructor(goods, price, qty) {
//         this.goods = goods
//         this.price = price
//         this.qty = qty
//         product.count++
//     }
//     product() {
//         console.log(`product: ${this.goods}`)
//         console.log(`price: ${this.price}`)
//         console.log(`quantity: ${this.qty}`)

//     }
//     total() {
//         console.log(this.price * this.qty)
//     }
// }
// let a = new product("yam", 2500, 2)
// let b = new product("garri", 50, 3)
// a.product()
// a.total()
// console.log(`Total products: ${product.count}`)
// console.log(`level: ${product.level}`)



// ***********************************************
//                     INHERIT
// ***********************************************

// class father {
//     alive = true
//     name = "Peter"
//     eat() {
//         console.log(`${this.name} is eating`)
//     }
//     talk() {
//         console.log(`${this.name} is talking`)
//     }
// }
// class son extends father {
//     name = "john"
//     ball() {
//         console.log(`${this.name} is playing`)
//     }
// }

// class daughter extends father {
//     name = "Esther"
//     height() {
//         return (`${this.name} is short `)
//     }

// }
// const Son = new son()
// const Daughter = new daughter()

// console.log(Daughter.height())



// ***********************************************
//                     SUPER
// ***********************************************





// // ***********************************************
// //                     DESTRUCTURING
// // ***********************************************

// const result = document.getElementById("re")
// const car = [ "toyota","benz", "bugatti"]
// const output = [car1,car2, car3]= car
// result.textContent = output


// const student1 = {
//     firstname: "blue",
//     age: "39",
//     course: "computer",
//     level: "pro"
// }

// const student2 = {
//     firstname: "blue",
//     age: "39",
//     course: "computer"  
// }
// let {firstname, age, course, level= "unemployed"}= student2
// console.log(firstname)
// console.log(age)
// console.log(course)
// console.log(level)

// const person = (firstname, lastname, age, job) =>{
//     console.log(`name: ${firstname}`)
//     console.log(`name: ${lastname}`)
//     console.log(`age: ${age}`)
//     console.log(`job: ${job}`)
// }
// person("david"," bur ",39, "developer")


//// ***********************************************
// //                    NESTED OBJECTS
// // ***********************************************

// const student1 = {
//     firstname: "david",
//     age: "39",
//     course: "computer",
//     level: "pro",
//     address: {
//         street: "vandeikya",
//         job: "developer",
//         career: "comp.sc"
//     }
// }
// console.log(student1.firstname)
// for(let pen in student1.address){
//     console.log(student1.address[pen])
// }

// Object.values(student1.address).forEach(value => {
//   console.log(value);
// });


//// ******************************************
// //                 getter and setter
// // ***********************************************
class student {

    constructor(name, age, level) {
        this.name = name
        this.age = age
        this.level = level

    }
    set Name(newName) {
        if (typeof newName === "string")
             this._name = newName
        
        else{
            console.error('error')
        }
    }
}


let a = new student(15, 20, 30)
=======
// const result = document.getElementById("re")

// let prices = [200, 400, 600, 800 ]
// const tax = prices.filter(prices => prices == 600)
// result.textContent =(`${tax}`)

// let prices = [200, 400, 600, 800 ]
// const tax = prices.reduce((sum, prices) => sum + prices, 0)
// result.textContent =(`${tax}`)


// function addTax(prices){
//     return prices * 2
// }
// const total = prices.map(addTax)
// console.log(total)



// const Try = function(name) {
//     console.log(name)
// }
// console.log(Try("blue"))

// const Try = (name) => {
//     console.log(name)
// }
// console.log(Try("blue"))



// const student = {
//     name: "destiny",
//     age: "45",
//     course: "computer",
//     level: "intermediate",
//     greet: function () {console.log(` Goodmorning ${this.name}`)}
// }
// const student2 = {
//     name: "blue",
//     age: "39",
//     course: "computer",
//     level: "pro"
// }
// console.log(student);
// console.log(student2);
// console.log(student.name);
// console.log(student.age);
// console.log(student.course);
// console.log(student.level);
// student.greet()



// *************************************
//            Constructor
// *************************************

// function student(name, age, job) {
//     this.name = name
//     this.age = age
//     this.job = job
// }
// let student1 = new student("david", 25, "developer")
// console.log(student1)
// let student2 = new student("anthony", 16, "student")
// console.log(student2)



// ***********************************************
//                      CLASS
// ***********************************************
// class product {
//     static count = 0
//     static level = "beginner"
//     constructor(goods, price, qty) {
//         this.goods = goods
//         this.price = price
//         this.qty = qty
//         product.count++
//     }
//     product() {
//         console.log(`product: ${this.goods}`)
//         console.log(`price: ${this.price}`)
//         console.log(`quantity: ${this.qty}`)

//     }
//     total() {
//         console.log(this.price * this.qty)
//     }
// }
// let a = new product("yam", 2500, 2)
// let b = new product("garri", 50, 3)
// a.product()
// a.total()
// console.log(`Total products: ${product.count}`)
// console.log(`level: ${product.level}`)



// ***********************************************
//                     INHERIT
// ***********************************************

// class father {
//     alive = true
//     name = "Peter"
//     eat() {
//         console.log(`${this.name} is eating`)
//     }
//     talk() {
//         console.log(`${this.name} is talking`)
//     }
// }
// class son extends father {
//     name = "john"
//     ball() {
//         console.log(`${this.name} is playing`)
//     }
// }

// class daughter extends father {
//     name = "Esther"
//     height() {
//         return (`${this.name} is short `)
//     }

// }
// const Son = new son()
// const Daughter = new daughter()

// console.log(Daughter.height())



// ***********************************************
//                     SUPER
// ***********************************************





// // ***********************************************
// //                     DESTRUCTURING
// // ***********************************************

// const result = document.getElementById("re")
// const car = [ "toyota","benz", "bugatti"]
// const output = [car1,car2, car3]= car
// result.textContent = output


// const student1 = {
//     firstname: "blue",
//     age: "39",
//     course: "computer",
//     level: "pro"
// }

// const student2 = {
//     firstname: "blue",
//     age: "39",
//     course: "computer"  
// }
// let {firstname, age, course, level= "unemployed"}= student2
// console.log(firstname)
// console.log(age)
// console.log(course)
// console.log(level)

// const person = (firstname, lastname, age, job) =>{
//     console.log(`name: ${firstname}`)
//     console.log(`name: ${lastname}`)
//     console.log(`age: ${age}`)
//     console.log(`job: ${job}`)
// }
// person("david"," bur ",39, "developer")


//// ***********************************************
// //                    NESTED OBJECTS
// // ***********************************************

// const student1 = {
//     firstname: "david",
//     age: "39",
//     course: "computer",
//     level: "pro",
//     address: {
//         street: "vandeikya",
//         job: "developer",
//         career: "comp.sc"
//     }
// }
// console.log(student1.firstname)
// for(let pen in student1.address){
//     console.log(student1.address[pen])
// }

// Object.values(student1.address).forEach(value => {
//   console.log(value);
// });


//// ******************************************
// //                 getter and setter
// // ***********************************************
class student {

    constructor(name, age, level) {
        this.name = name
        this.age = age
        this.level = level

    }
    set Name(newName) {
        if (typeof newName === "string")
             this._name = newName
        
        else{
            console.error('error')
        }
    }
}


let a = new student(15, 20, 30)
>>>>>>> fd1b7801fb06605736548e6b0b69b4c32ad8df1f
console.log(a.name)