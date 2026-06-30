/*
    Arrow Function
*/

// First Try
let test = function () {
    document.getElementById('show').innerHTML = this;
} 

// Window Object Called The Function
window.onload = test; 

// Button Object Called The Function
document.getElementById('button').addEventListener('click', test);

// Second Try
let test2 = () => document.getElementById('show').innerHTML = this;

// Window Object Called The Function
window.onload = test2;

// Button Object Called The Function
document.getElementById('button').addEventListener('click', test2);

// ##########################################
// Every object has its own this but the arrow function take its this from its context

// by regular function
// function Person() {

//     let that = this
//     this.age = 0;

//     setInterval(function () {

//         that.age++;

//         console.log(that.age);

//     }, 1000);

// }
// let user = new Person();


// by arrow function

function Person() {

    this.age = 0; 

    setInterval(() => {

        this.age++;

        console.log(this.age);

    }, 1000);

}

let user = new Person();