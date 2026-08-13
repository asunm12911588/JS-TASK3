// Task 1 - Employee Eligibility

let employeeName = prompt("Enter employee name");
let age = Number(prompt("Enter age"));
let experience = Number(prompt("Enter experience"));
let salary = Number(prompt("Enter salary"));

if (age >= 21 && experience >= 1 && salary >= 20000) {
    console.log("Employee is eligible");
}
else {
    if (age < 21) {
        console.log("Age should be 21 or above");
    }

    if (experience < 1) {
        console.log("Experience should be at least 1 year");
    }

    if (salary < 20000) {
        console.log("Salary should be 20000 or above");
    }
}


// Task 2 - ATM Withdrawal

let balance = 10000;

let amount = Number(prompt("Enter withdrawal amount"));

if (amount <= 0) {
    console.log("Amount must be greater than 0");
}
else if (amount >= balance) {
    console.log("Insufficient balance");
}
else if (amount % 100 != 0) {
    console.log("Amount should be a multiple of 100");
}
else {
    balance = balance - amount;

    console.log("Withdrawal successful");
    console.log("Remaining balance: ₹" + balance);
}


// Task 3 - Login System

let correctUsername = "admin";
let correctPassword = "12345";

let attempts = 0;

while (attempts < 3) {

    let username = prompt("Enter username");
    let password = prompt("Enter password");

    attempts++;

    if (username == correctUsername && password == correctPassword) {
        console.log("Login successful");
        break;
    }
    else {
        console.log("Wrong username or password");
    }

    if (attempts == 3) {
        console.log("Account locked");
    }
}


// Task 4 - Student Grade System

let math = Number(prompt("Enter Math mark"));
let english = Number(prompt("Enter English mark"));
let science = Number(prompt("Enter Science mark"));
let social = Number(prompt("Enter Social mark"));
let computer = Number(prompt("Enter Computer mark"));

let total = math + english + science + social + computer;

let average = total / 5;

let grade;

if (average >= 90) {
    grade = "A";
}
else if (average >= 80) {
    grade = "B";
}
else if (average >= 70) {
    grade = "C";
}
else if (average >= 60) {
    grade = "D";
}
else {
    grade = "F";
}

console.log("Total = " + total);
console.log("Average = " + average);
console.log("Grade = " + grade);


// Task 5 - Number Pattern

console.log("Pattern 1");

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

console.log("Pattern 2");

for (let i = 5; i >= 1; i--) {
    console.log(i);
}

console.log("Pattern 3");

let numbers = "";

for (let i = 1; i <= 5; i++) {
    numbers = numbers + i + " ";
}

console.log(numbers);


// Task 6 - Shopping Cart

let products = ["Laptop", "Mouse", "Keyboard", "Monitor"];

let prices = [50000, 1000, 2000, 15000];

let totalPrice = 0;

for (let i = 0; i < products.length; i++) {

    console.log(products[i] + " - ₹" + prices[i]);

    totalPrice = totalPrice + prices[i];
}

console.log("Total = ₹" + totalPrice);


// Task 7 - Employee Object

let employee = {
    name: "hussain",
    empId: "STK-26-4319",
    role: "Dotnet developer",
    salary: 42000
};

for (let key in employee) {
    console.log(key + " : " + employee[key]);
}

function calculateBonus(salary) {

    if (salary >= 40000) {
        return 5000;
    }
    else {
        return 3000;
    }
}

let bonus = calculateBonus(employee.salary);

console.log("Bonus = ₹" + bonus);


// Task 8 - Bank Account Functions

function deposit(balance, amount) {
    return balance + amount;
}

function withdraw(balance, amount) {
    return balance - amount;
}

function checkBalance(balance) {
    return balance;
}

let bankBalance = 10000;

bankBalance = deposit(bankBalance, 5000);

console.log("Deposited: ₹5000");

bankBalance = withdraw(bankBalance, 2000);

console.log("Withdrawn: ₹2000");

console.log("Current Balance: ₹" + checkBalance(bankBalance));


// Task 9 - Callback Calculator

function add(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

function mul(a, b) {
    return a * b;
}

function div(a, b) {
    return a / b;
}

function calculate(callback, a, b) {
    return callback(a, b);
}

console.log(calculate(add, 20, 10));
console.log(calculate(sub, 20, 10));
console.log(calculate(mul, 20, 10));
console.log(calculate(div, 20, 10));