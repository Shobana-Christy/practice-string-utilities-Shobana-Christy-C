/*Part 2: Practicing String Utilities 
1. Create the stringUtils.js Module: 
○ Define and export the following functions: 
■ capitalize(str): Converts the first letter of a string to 
uppercase. 
■ reverse(str): Reverses the characters in a string. 
■ contains(str, substr): Checks if a substring exists within a 
string and returns true or false. */


function capitalize(str) {
    try {
        if (typeof str !== "string") {
            throw new Error("Input must be string.");
        }
        if (!str) {
            throw new Error("No input was provided.");
        }
        if (str.trim() === "") {
            throw new Error("Blank input was provided.");
        }
        return str.charAt(0).toUpperCase() + str.slice(1);
    } catch (err) {
        console.log(`Error: ${err.message}`);
        return "";
    }
}

function reverse(str) {
    try {
        if (typeof str !== "string") {
            throw new Error("Input must be string.");
        }
        if (!str) {
            throw new Error("No input was provided.");
        }
        if (str.trim() === "") {
            throw new Error("Blank input was provided.");
        }
        return str.split("").reverse().join("");
    } catch (err) {
        console.log(`Error: ${err.message}`);
        return "";
    }

}


function contains(str, substr) {
    try {
        if (typeof str !== "string") {
            throw new Error("Input must be string.");
        }
        if (!str) {
            throw new Error("No input was provided.");
        }
        if (str.trim() === "") {
            throw new Error("Blank input was provided.");
        }
        if (typeof substr !== "string") {
            throw new Error("Substring must be string");
        }
        if (!substr) {
            throw new Error("No input substring was provided.");
        }
        // if (substr.trim() === "") {
        //     // throw new Error("Blank input substring was provided");
        // }

        return str.includes(substr);
    } catch (err) {
        console.log(`Error: ${err.message}`);
        return "";
    }
}
module.exports = { capitalize: capitalize, reverse: reverse, contains: contains };