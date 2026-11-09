let fName = "Bob";
let lName = "Smith";
let flatNumber = 12;
let phoneNumber = "123-456-7890";

const phoneBookEntry1 = {fName: "Alice", lName: "Johnson", flatNumber: 34, phoneNumber: "987-654-3210"};
const phoneBookEntry2 = {fName: "Charlie", lName: "Brown", flatNumber: 56, phoneNumber: "555-555-5555"};
const phoneBookEntry3 = {fName: "David", lName: "Williams", flatNumber: 78, phoneNumber: "111-222-3333"};
const phoneBookEntry4 = {fName: "Eve", lName: "Davis", flatNumber: 90, phoneNumber: "444-444-4444"};
const phoneBookEntry5 = {fName: "Frank", lName: "Miller", flatNumber: 12, phoneNumber: "999-999-9999"};
const phoneBookEntry6 = {fName: "Grace", lName: "Wilson", flatNumber: 34, phoneNumber: "888-888-8888"};
const phoneBookEntry7 = {fName: "Hannah", lName: "Moore", flatNumber: 56, phoneNumber: "777-777-7777"};
const phoneBookEntry8 = {fName: "Ian", lName: "Taylor", flatNumber: 78, phoneNumber: "666-666-6666"};
const phoneBookEntry9 = {fName: "Jack", lName: "Anderson", flatNumber: 90, phoneNumber: "555-555-5555"};
const phoneBookEntry10 = {fName: "Karen", lName: "Thomas", flatNumber: 12, phoneNumber: "444-444-4444"};

const phoneBook = [
    phoneBookEntry1,
    phoneBookEntry2,
    phoneBookEntry3,
    phoneBookEntry4,
    phoneBookEntry5,
    phoneBookEntry6,
    phoneBookEntry7,
    phoneBookEntry8,
    phoneBookEntry9,
    phoneBookEntry10
];

document.getElementById("fName").textContent = `First Name: ${fName}`;
document.getElementById("lName").textContent = `Last Name: ${lName}`;
document.getElementById("flatNumber").textContent = `Flat Number: ${flatNumber}`;
document.getElementById("phoneNumber").textContent = `Phone Number: ${phoneNumber}`;

console.log(phoneBookEntry1);
console.log(phoneBookEntry2);
console.log(phoneBookEntry3);
console.log(phoneBookEntry4);
console.log(phoneBook.length);

const phoneBookEntry11 = {fName: "Liam", lName: "Jackson", flatNumber: 34, phoneNumber: "333-333-3333"};
console.log(phoneBookEntry11);
phoneBook.push(phoneBookEntry11);
console.log(phoneBook.length);
phoneBook.pop();
console.log(phoneBook.length);


