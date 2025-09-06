/*2. Test the Module in app.js: 
○ Import the stringUtils.js module into app.js. 
○ Test each function with different string inputs and log the results to 
the console. 
3. Ensure Reusability: 
○ Design the module functions to handle edge cases, such as empty 
strings or undefined inputs.*/

const stringUtils = require("./stringUtils.js");
console.log("----------------testing edge cases for Capitalize-----------------");
console.log(stringUtils.capitalize("apple"));
console.log(stringUtils.capitalize(""));
console.log(stringUtils.capitalize(null));
console.log(stringUtils.capitalize());
console.log(stringUtils.capitalize(" "));
console.log(stringUtils.capitalize(true));
console.log(stringUtils.capitalize(false));
console.log("----------------testing edge cases for Reverse-----------------");
console.log(stringUtils.reverse("LaunchCode"));
console.log(stringUtils.reverse(""));
console.log(stringUtils.reverse(null));
console.log(stringUtils.reverse());
console.log(stringUtils.reverse(" "));
console.log(stringUtils.reverse(true));
console.log(stringUtils.reverse(false));
console.log("----------------testing edge cases for Contains-----------------");
console.log(stringUtils.contains("Hello world", "world"));
console.log(stringUtils.contains("", "world"));
console.log(stringUtils.contains(" ", "world"));
console.log(stringUtils.contains("world", ""));
console.log(stringUtils.contains("Hello world", " "));
console.log(stringUtils.contains("Hello world", ""));
console.log(stringUtils.contains("Hello world"));
console.log(stringUtils.contains(true, ""));
console.log(stringUtils.contains(false, ""));
console.log(stringUtils.contains("Hello world", true));
console.log(stringUtils.contains("Hello world", false));

