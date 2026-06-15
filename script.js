 let employees=[
      {
         name:"harthika",
         role:"Front-end Developer",
         salary:55000,
      },
      {
         name:"shekar",
         role:"CA",
         salary:95000,
      },
      {
         name:"Shiva",
         role:"Data Analytic",
         salary:75000,
      }
     ]
    function addEmployee(){
       const name =document.getElementById("name").value;
       const role =document.getElementById("role").value;
       const salary =Number(document.getElementById("salary").value);
       

       if(name === "" || role === "" || salary === 0  ){
                alert("Fill all fields");
                return;
        }
       const employee = {
          name: name,
          role :role,
          salary: salary,
        };
        employees.push(employee);

        console.log("Employee Added:", employee);

        document.getElementById("name").value="";
        document.getElementById("role").value="";
        document.getElementById("salary").value="";
        

        displayEmployee();
    }
    function removeEmployee() {
    if (employees.length > 0) {
        let removedEmployee = employees.pop();
        console.log("Removed Employee:", removedEmployee);
        displayEmployee();
    } else {
        alert("No employees available");
    }
}


// Display Employees Function

function displayEmployee() {

    let employeeList = document.getElementById("employeeList");
         employeeList.innerHTML = "";
    for (let i = 0; i < employees.length; i++) {

        employeeList.innerHTML += 
        ` <div class="employee-card">
            <h3>${employees[i].name}</h3>
            <p><strong>Role:</strong> ${employees[i].role}</p>
            <p><strong>Salary:</strong> ₹${employees[i].salary}</p>
        </div>`;

        console.log(
            employees[i].name,
            employees[i].role,
            employees[i].salary
        );
    }
}

displayEmployee();
