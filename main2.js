/*
var
        - Function Scope
        - Can be redeclared
        - Can assign different value
        - When you call variable before declare it var will return undefined
        - It generates property with the name of the variable inside the window object but var shouldn't be inside any scope, so it's not organized and accessable from everywhere
        (window and this)

    let
        - Block Scope
        - Cannot be redeclared
        - Can assign different value
        - When you call variable before declare it let will return error which is more logical
        - It doesn't generates property with the name of the variable inside the window object and it will return undefined

    const
        - Block Scope
        - Cannot be redeclared
                - ITS A NAMING CONVENTION TO UPPERCASE IT
        - Cannot assign new value
        - When you call variable before declare it let will return error which is more logical
        - It doesn't generates property with the name of the variable inside the window object and it will return undefined

    - Object.freeze(objectName) READONLY
*/

