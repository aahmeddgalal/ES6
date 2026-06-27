/*
    Default Parameters
*/

// First Example

function showMyInfo(username, role, theme) {

    // username = username === undefined ? 'Default User' : username
    username = username || 'Default User';
    role = role || 'Default Role';
    theme = theme || 'Default Theme';

    return `Hello ${username}, Your Role Is: ${role}, Website Theme is: ${theme}`;

}

console.log(showMyInfo());
console.log(showMyInfo("Osama"));
console.log(showMyInfo("Osama", "Admin"));
console.log(showMyInfo("Osama", "Admin", "Black"));

// ###########################

// Second Example

function showMyInfo(username = "Default User", role = "Default Role", theme = "Default Theme") {
    return `Hello ${username}, Your Role Is: ${role}, Website Theme is: ${theme}`;
}

console.log(showMyInfo());
console.log(showMyInfo("Osama"));
console.log(showMyInfo("Osama", "Admin"));
console.log(showMyInfo("Osama", "Admin", "Black"));