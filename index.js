//  Q1 Write a program that allow to user enter number then printit
/*var num = + window.prompt("Enter Number");
console.log(num);*/


//  Q2 Write a program that take number from user then print yes if that number can divide by 3 and 4 otherwise print no
/*var num1 = + window.prompt("Enter Number");
if(num1 % 3=== 0 && num1 % 4 === 0){
    console.log("Yes");
    }else{
        console.log("No");
}
*/


//  Q3 Write a program that allows the user to insert 2 integers then print the max
/*var number1 = + window.prompt("Enter Number 1");
var number2 = + window.prompt("Enter Number 2");
if (number1 > number2) {
    console.log(number1 + " is greater than " + number2);
    } else if (number1 < number2) {
        console.log(number2 + " is greater than " + number1);
        } else {
            console.log(number1 + " is equal to " + number2);
            }*/


// Q4 Write a program that allows the user to insert an integer then print negative if it is negative number otherwise print positive.
/*var num = + window.prompt("Enter Number");
if (num > 0) {
    console.log(num + " is positive number");
    } else if (num < 0) {
        console.log(num + " is negative number");
        } else {
            console.log(num + " is zero");
            }*/


// Q5 Write a program that take 3 integers from user then print the max element and the min element.
/*var num1 = + window.prompt("Enter Number1");
var num2 = + window.prompt("Enter Number2");
var num3 = + window.prompt("Enter Number3");
if (num1 > num2 && num1 > num3) {
    console.log("Max element =" + num1)
        } else if (num2 > num1 && num2 > num3) {
            console.log("Max element =" + num2)
                }else{
                            console.log("Max element =" + num3)
                        }
if (num1 > num3 && num2 > num3){
    console.log("Min element =" + num3)
    }else if (num1 > num2 && num3 > num2){
        console.log("Min element =" + num2)
        }else{
            console.log("Min element =" + num1)
            }*/


// Q6 Write a program that allows the user to insert integer number then check If a number is oven or odd
/*var num = + window.prompt("Enter Number");
if (num % 2 === 0) {
    console.log(num + " is even number");
    } else {
        console.log(num + " is odd number");
}*/


// Q7 Write a program that take character from user then if it is vowel chars (a,e,I,o,u) then print vowel otherwise print consonant
/*var character =  window.prompt("Enter character");
if (character == "a" || character == 'e' || character == 'l' || character == 'o' || character === 'u')    
{
    console.log("The character is vowel");
    } else {
        console.log("The character is consonant");
}*/


// Q8 Write a program that allows user to insert integer then print all numbers between 1 to that’s number
/*var num = + window.prompt("Enter Number")
for(var i = 1 ; i<= num; i++){
    console.log(i)
}*/


//  Q9 Write a program that allows userto insert integer then print a multiplication table up to 12.
/*var num = + window.prompt("Enter Number")
for(var i = 1 ; i <= 12  ; i++){
    console.log(num*i)
}*/


// Q10 Write a program that allows to user to insert number then print all even numbers between 1 to this number
/*var num = + window.prompt("Enter Number")
for(var i = 1 ; i <= num ; i++){
    if(i % 2 === 0){
        console.log(i)
        }
    }*/


// Q11 Write a program that take two integers then print the power
/*var num1 = + window.prompt("Enter Number1");
var num2 = + window.prompt("Enter Number2");
console.log(num1 ** num2);*/


// Q12 Write a program to enter marks of five subjects and calculate total, average and percentage.
/*var subject1 = + window.prompt("Enter Marks of Subject1");
var subject2 = + window.prompt("Enter Marks of Subject2");
var subject3 = + window.prompt("Enter Marks of Subject3");
var subject4 = + window.prompt("Enter Marks of Subject4");
var subject5 = + window.prompt("Enter Marks of Subject5");
var total = subject1 + subject2 + subject3 + subject4 + subject5;
var average = total / 5;
var percentage = (total / 500) * 100;
console.log("Total Marks = " + total);
console.log("Average Marks = " + average);
console.log("Percentage = " + percentage);*/


// Q13 Write a program to input month number and print number of days in that month.
/*var month = + window.prompt("Enter Month");
if (month == 1 || month == 3 || month == 5 || month == 7 || month == 8 || month == 10 || month == 12) {
        console.log("Number of days in month " + month + " is 31");
        } else if (month == 4 || month == 6 || month == 9 || month == 11) {
                console.log("Number of days in month " + month + " is 30");
                } else if (month == 2) {
                    console.log("Number of days in month " + month + " is 28");
                    } else {
                        console.log("Invalid month");
                        }*/


// Q14 Write a program to input marks of five subjects Physics, Chemistry, Biology, Mathematics and Computer , Find percentage and grade
//Percentage >= 90%: Grad A
//Percentage >= 80%: Grad B
//Percentage >= 70%: Grad C
//Percentage >= 60%: Grad D
//Percentage >= 40%: Grad E
//Percentage < 40%: Grad F

/*
var physics = + window.prompt("Enter marks of Physics:");
var chemistry = + window.prompt("Enter marks of Chemistry:");
var biology = + window.prompt("Enter marks of Biology:");
var mathematics = + window.prompt("Enter marks of Mathematics:");
var computer = + window.prompt("Enter marks of Computer:");

var total = physics + chemistry + biology + mathematics + computer;
var percentage = (total / 500) * 100; // Assuming each subject is out of 100
var grade;
if (percentage >= 90) {
    grade = "A";
} else if (percentage >= 80) {
    grade = "B";
} else if (percentage >= 70) {
    grade = "C";
} else if (percentage >= 60) {
    grade = "D";
} else if (percentage >= 40) {
    grade = "E";
} else {
    grade = "F";
}

console.log("Total Marks = " + total);
console.log("Percentage = " + percentage + "%");
console.log("Grade = " + grade);
*/


//                                 switch

// Q15 Write a program to print total number of days in month 
/*var month = + window.prompt("Enter Month");
switch (month) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
    console.log("31");
    break;
    case 4:
    case 6:
    case 9:
    case 11:
    console.log("30");
    break;
    case 2:
    console.log("28 or 29");
    break;
}*/


// Q16 Write a program to check whether an alphabet is vowel or consonant
/*var alphabet = window.prompt("Enter Alphabet");
switch (alphabet) {
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
    console.log("Vowel");
    break;
    default:
    console.log("Consonant");
    }*/


// Q17 Write a program to find maximum between two numbers 
/*var num1 = + window.prompt("Enter First Number");
var num2 = + window.prompt("Enter Second Number");
switch (true) {
    case (num1 > num2):
    console.log("Maximum Number is " + num1);
    break;
    default:
    console.log("Maximum Number is " + num2);
}*/


// Q18 18- Write a program to check whether a number is even or odd
/*var number = + window.prompt("Enter Number");
switch (true) {
    case (number % 2 == 0):
    console.log("Number is Even");
    break;
    default:
    console.log("Number is Odd");
    }*/


// Q19 Write a program to check whether a number is positive or negative or zero
/*var number = + window.prompt("Enter Number");
switch (true) {
    case (number > 0):
    console.log("Number is Positive");
    break;
    case (number < 0):
    console.log("Number is Negative");
    break;
    default:
    console.log("Number is Zero");
    }*/


// Q20 Write a program to create Simple Calculator 
/*var num1 = + window.prompt("Enter First Number");
var num2 = + window.prompt("Enter Second Number");
var choice = window.prompt("Enter Choice (1.Add, 2.Subtract, 3.Multiply, 4.Divide)");
    switch (choice) {
        case "1":
        console.log("Addition is " + (num1 + num2));
        break;
        case "2":
        console.log("Subtraction is " + (num1 - num2));
        break;
        case "3":
        console.log("Multiplication is " + (num1 * num2));
        break;
        case "4":
        console.log("Division is " + (num1 / num2));
        break;
        default:
        console.log("Invalid Choice");
        }*/