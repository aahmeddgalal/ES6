/*
    Rest Parameters ...
*/

// First Example

function showInfo(a, b, c, ...myParams) {

    console.log("Param a", a);
    console.log("Param b", b);
    console.log("Param c", c);
    console.log("Param myParams", myParams);

    return `Console Output Done`;

}

console.log(showInfo("One", "Two", "Three", "Four", "Five", "Six", "Seven"));

// ###########################

// Second Example

function addAll(...myParams) {

    let myNumber = 0;

    for (let myParam of myParams) myNumber += myParam;

    return myNumber;

}

console.log(addAll(1));
console.log(addAll(1, 2, 3));
console.log(addAll(1, 2, 10, 50, 100));

