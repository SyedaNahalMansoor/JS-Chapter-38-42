// Q:1 Write a custom function power ( a, b ), to calculate the value of a raised to b.
// Ans : 
// function power(a, b) {
//   let result = 1;
//   for (let i = 1; i <= b; i++) {
//     result = result * a;
//   }
//   return result;
// }
// let base = +prompt("Enter base number:");
// let exponent = +prompt("Enter exponent:");
// console.log("Answer is: " + power(base, exponent));

// Q:2 Any year is entered through the keyboard. Write a function to determine whether the year is a leap year or not. Leap years ..., 2012, 2016, 2020, …
// Ans :
// function isLeapYear(year) {
//   if (year % 4 === 0) {
//     return true;
//   } else {
//     return false;
//   }
// }
// let year = +prompt("Enter a year:");
// if (isLeapYear(year)) {
//   console.log(year + " is a leap year");
// } else {
//   console.log(year + " is not a leap year");
// }

// Q:3 If the lengths of the sides of a triangle are denoted by a, b, and c, then area of triangle is given by area = S(S − a)(S − b)(S − c) where, S = ( a + b + c ) / 2 Calculate area of triangle using 2 functions
// Ans : 
// function calcS(a, b, c) {
//   return (a + b + c) / 2;
// }
// function calcArea(a, b, c) {
//   let S = calcS(a, b, c);
//   let area = S * (S - a) * (S - b) * (S - c);
//   return area;
// }
// let a = +prompt("Enter side a:");
// let b = +prompt("Enter side b:");
// let c = +prompt("Enter side c:");

// let result = calcArea(a, b, c);
// console.log("Area of triangle is: " + result);

// Q:4 Write a function that receives marks received by a student in 3 subjects and returns the average and percentage of these marks.there  should be 3 functions one is the mainFunction and other are for average and percentage. Call those functions from mainFunction and display result in mainFunction.
// Ans : 
// function average(m1, m2, m3) {
//   return (m1 + m2 + m3) / 3;
// }

// function percentage(m1, m2, m3) {
//   let total = 300; 
//   let obtained = m1 + m2 + m3;
//   return (obtained / total) * 100;
// }

// function mainFunction() {
//   let sub1 = +prompt("Enter marks of subject 1:");
//   let sub2 = +prompt("Enter marks of subject 2:");
//   let sub3 = +prompt("Enter marks of subject 3:");

//   let avg = average(sub1, sub2, sub3);
//   let per = percentage(sub1, sub2, sub3);

//   console.log("Average: " + avg);
//   console.log("Percentage: " + per + "%");
// }
// mainFunction();

// Q:5 You have learned the function indexOf. Code your own custom function that will perform the same functionality. You can code for single character as of now.
// Ans :
// function customIndexOf(str, char) {
//   for (let i = 0; i < str.length; i++) {
//     if (str[i] === char) {
//       return i;  
//     }
//   }
//   return -1;
// }
// let text = prompt("Enter a string:");
// let letter = prompt("Enter a character to find:");

// let result = customIndexOf(text, letter);
// console.log("Index is: " + result);

// Q:6 Write a function to delete all vowels from a sentence. Assume that the sentence is not more than 25 characters long.
// Ans : 
// function removeVowels(sentence) {
//   let result = "";

//   for (let i = 0; i < sentence.length; i++) {
//     let ch = sentence[i];
//     if (
//       ch !== "a" && ch !== "e" && ch !== "i" && ch !== "o" && ch !== "u" &&
//       ch !== "A" && ch !== "E" && ch !== "I" && ch !== "O" && ch !== "U"
//     ) {
//       result += ch;
//     }
//   }

//   return result;
// }
// let sentence = prompt("Enter a sentence (max 25 characters):");
// console.log("After removing vowels: " + removeVowels(sentence));

// Q:7 Write a function with switch statement to count the number of occurrences of any two vowels in succession in a line of text. For example, in the sentence “Pleases read this application and give me gratuity” Such occurrences are ea, ea, ui.
// Ans :
// function countDoubleVowels(str) {
//   let count = 0;

//   for (let i = 0; i < str.length - 1; i++) {
//     let first = str[i].toLowerCase();
//     let second = str[i + 1].toLowerCase();
//     let pair = first + second;

//     switch (pair) {
//       case "aa":
//       case "ae":
//       case "ai":
//       case "ao":
//       case "au":
//       case "ea":
//       case "ee":
//       case "ei":
//       case "eo":
//       case "eu":
//       case "ia":
//       case "ie":
//       case "ii":
//       case "io":
//       case "iu":
//       case "oa":
//       case "oe":
//       case "oi":
//       case "oo":
//       case "ou":
//       case "ua":
//       case "ue":
//       case "ui":
//       case "uo":
//       case "uu":
//         count++;
//         break;
//     }
//   }
//   return count;
// }
// let line = prompt("Enter a sentence:");
// console.log("Double vowel occurrences: " + countDoubleVowels(line));

// Q:8 The distance between two cities (in km.) is input through the keyboard. Write four functions to convert and print this distance in meters, feet, inches and centimeters.
// Ans : 
// function toMeters(km) {
//   return km * 1000;
// }
// function toFeet(km) {
//   return km * 3280.84;
// }
// function toInches(km) {
//   return km * 39370.1;
// }
// function toCentimeters(km) {
//   return km * 100000;
// }
// let distance = +prompt("Enter distance between two cities (in km):");

// console.log("Meters: " + toMeters(distance));
// console.log("Feet: " + toFeet(distance));
// console.log("Inches: " + toInches(distance));
// console.log("Centimeters: " + toCentimeters(distance));

// Q:9 Write a program to calculate overtime pay of employees. Overtime is paid at the rate of Rs. 12.00 per hour for every hour worked above 40 hours. Assume that employees do not work for fractional part of an hour.
// Ans : 
// function calculateOvertime(hoursWorked) {
//   let overtimeRate = 12; 
//   let overtimeHours = 0;

//   if (hoursWorked > 40) {
//     overtimeHours = hoursWorked - 40;
//   }

//   return overtimeHours * overtimeRate;
// }
// let hours = +prompt("Enter total hours worked by employee:");

// let overtimePay = calculateOvertime(hours);
// console.log("Overtime pay is: Rs. " + overtimePay);

// Q:10 A cashier has currency notes of denominations 10, 50 and 100. If the amount to be withdrawn is input through the keyboard in hundreds, find the total number of currency notes of each denomination the cashier will have to give to the withdrawer.
// Ans : 
// function calculateNotes(amount) {
//   let hundreds = Math.floor(amount / 100);
//   amount = amount % 100;

//   let fifties = Math.floor(amount / 50);
//   amount = amount % 50;

//   let tens = Math.floor(amount / 10);

//   console.log("You will have " + hundreds + " hundred notes, " + fifties + " fifty notes, " + tens + " ten notes.");
// }
// let withdrawAmount = +prompt("Enter amount to withdraw:");

// calculateNotes(withdrawAmount);