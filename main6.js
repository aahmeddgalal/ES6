/*
    Spread Operator ...
*/

// On Arraies and on Objects

// First Example

let arrayOne = [1, 2, 3],
    arrayTwo = [4, 5];

console.log(arrayOne.concat(arrayTwo));

let allArrays = [...arrayOne, ...arrayTwo];
console.log(allArrays);

function sum(x, y, z) {
    return x + y + z;
}

const myNumbers = [1, 2, 3];

console.log(myNumbers)
console.log(...myNumbers)
console.log(sum(...myNumbers))

// ###########################

// Second Example

let arrayOne = [1, 2, 3],
    arrayTwo = [4, 5],
    customArray = [1, 2, 3, ...arrayTwo, 6, 7];

console.log(customArray);

// ###########################

// Third Example

let arrayOne = [1, 2, 3],
    arrayTwo = [...arrayOne]; // Shalow Copy

arrayTwo.push(4);

console.log(arrayOne); //[1, 2, 3]
console.log(arrayTwo); //[1, 2, 3, 4]

// ###########################

// Fourth Example

let arrayOne = [1, 2, 3, 100, -10, 500];

console.log(Math.min(...arrayOne));