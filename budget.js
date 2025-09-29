// logout
function logout(){
    window.location="./index.html"
}

// register
function register(){
    registrationpage={
        user:uname.value,
        emails:email.value,
        pass:pswd.value
    }
    if(localStorage.getItem(registrationpage.user)){
        alert("User already exists")
    }
    else{
        localStorage.setItem(registrationpage.user,JSON.stringify(registrationpage));
        alert("Registered Successfully")
        uname.value=""
        email.value=""
        pswd.value=""
        window.location='./index.html'
    }

}
// Login Page
function login(){

    loginpage={
      user:uname.value,
      pass:pswd.value  
    }
    if(localStorage.getItem(loginpage.user)){
       let details= JSON.parse(localStorage.getItem(loginpage.user))
       if(details.pass==loginpage.pass){
        alert("Login Sucessfully")
        console.log(" Setting activeUser",loginpage.user);
        sessionStorage.setItem("activeUser",loginpage.user)
        window.location="./budget.html"
       }
       else{
            alert("Incorrect Password")
        }
    }
    else{
        alert("user is not registered")
        }
    }



// welcome user
window.onload = function () {
    let windowuser = sessionStorage.getItem("activeUser"); 
    console.log(windowuser);
        document.getElementById("head1").innerHTML = `<i class="fa-solid fa-user fa-fade"></i>Welcome ${windowuser}`;
}



let balance=0;
let totalExpense=0;
let expenseData={};

 function addIncome(){
    income={
        intype:incomeType.value,
        inamt:Number(incomeAmount.value)
    }
    if(income.intype && income.inamt > 0){     
        balance+=income.inamt;
        document.getElementById("balance").innerText = balance;
        
        alert("Income is added Successfully")

        let table = document.getElementById("incomeTable");
        let row = table.insertRow(-1);
        row.insertCell(0).innerText = income.intype;
        row.insertCell(1).innerText = income.inamt;
        row.insertCell(2).innerText = balance;
        row.insertCell(3).innerText = new Date().toLocaleString();

        incomeType.value = "";
        incomeAmount.value = "";

      } else {
        alert("Please enter valid income details.");
      }
    }


function addExpense(){
        expense={
            extype:expenseType.value,
            examt:Number(expenseAmount.value)
        }
        if (expense.examt > balance) {
    alert("Expense exceeds available balance!");
    return;
}

     if(expense.extype && expense.examt >0){
        totalExpense+= expense.examt;
        balance -=expense.examt;
        document.getElementById("expense").innerText = totalExpense;
        document.getElementById("balance").innerText = balance;
        alert("Expense is added Successfully")
        // Store for chart
        if (!expenseData[expense.extype]) {
          expenseData[expense.extype] = 0;
        }
        expenseData[expense.extype] += expense.examt;

        let table = document.getElementById("expenseTable");
        let row = table.insertRow(-1);
        row.insertCell(0).innerText = expense.extype;
        row.insertCell(1).innerText = expense.examt;
        row.insertCell(2).innerText = balance;
        row.insertCell(3).innerText = new Date().toLocaleString();

        expenseType.value = "";
        expenseAmount.value = "";
    }
    else{
        alert("Please enter valid expense details..")
    }
    
     }
     function clearAll(){
        alert("All records are cleared")
        sessionStorage.removeItem("activeUser")
        balance = 0;
        totalIncome = 0;
        totalExpense = 0;
        expenseData = {};

    
    document.getElementById("balance").innerText = 0;
    document.getElementById("expense").innerText = 0;
    if (document.getElementById("totalIncome")) {
        document.getElementById("totalIncome").innerText = 0;
    }

    
    document.getElementById("incomeTable").innerHTML = `
        <tr>
            <th>Type</th>
            <th>Amount</th>
            <th>Balance</th>
            <th>Date & Time</th>
        </tr>`;
    
    document.getElementById("expenseTable").innerHTML = `
        <tr>
            <th>Type</th>
            <th>Amount</th>
            <th>Balance</th>
            <th>Date & Time</th>
        </tr>`;

    // Clear chart if shown
    if (myChart) {
    myChart.destroy();
    myChart = null; 
  }


}


let myChart; 

function showChart() {
    const ctx = document.getElementById('myChart').getContext("2d");
    if (myChart) {
    myChart.destroy();
  }

  // Merge all expense data
  let labels = Object.keys(expenseData);
  let values = Object.values(expenseData);

  // Fallback if no data
  if (labels.length === 0) {
    alert("No expense data available.");
    return;
  }
console.log("Chart Data:", labels, values);
  // Colors for chart slices
  let colors = [    
    "#4bc0c0", "#9966ff", "#ff9f40",
    "#ff6384", "#36a2eb", "#ffcd56", 
  ];
 myChart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: labels,
    datasets: [{
        data:values,
      backgroundColor: colors.slice(0, labels.length)
    }]
  },
  options: {
    responsive:false,
    plugins:{
    title: {
      display: true,
      text: "Budget Chart"
    }
  }
}
});
}