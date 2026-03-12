let expenses = [];
let index = -1;

function addExpense(){

let name = document.getElementById("name").value;
let amount = document.getElementById("amount").value;
let category = document.getElementById("category").value;

expenses.push({name:name, amount:amount, category:category});

showExpenses();
}

function showExpenses(){

let table = document.getElementById("table");
table.innerHTML = "";

let total = 0;

for(let i=0;i<expenses.length;i++){

table.innerHTML +=
"<tr>" +
"<td>"+expenses[i].name+"</td>" +
"<td>"+expenses[i].amount+"</td>" +
"<td>"+expenses[i].category+"</td>" +
"<td>" +
"<button onclick='editExpense("+i+")'>Edit</button>" +
"<button onclick='deleteExpense("+i+")'>Delete</button>" +
"</td>" +
"</tr>";

total += Number(expenses[i].amount);
}

document.getElementById("total").innerHTML = total;
}

function deleteExpense(i){

expenses.splice(i,1);
showExpenses();
}

function editExpense(i){

document.getElementById("name").value = expenses[i].name;
document.getElementById("amount").value = expenses[i].amount;
document.getElementById("category").value = expenses[i].category;

index = i;
}

function updateExpense(){

let name = document.getElementById("name").value;
let amount = document.getElementById("amount").value;
let category = document.getElementById("category").value;

expenses[index] = {name:name, amount:amount, category:category};

showExpenses();
}