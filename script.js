let employees = [];
let id = 1;

const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const ageInput = document.getElementById("age");

const addBtn = document.getElementById("addBtn");

const message = document.getElementById("message");
const employeeList = document.getElementById("employeeList");
const emptyMsg = document.getElementById("emptyMsg");


// Add Employee
addBtn.addEventListener("click", function () {

  const name = nameInput.value.trim();
  const profession = professionInput.value.trim();
  const age = ageInput.value.trim();

  // Validation
  if (name === "" || profession === "" || age === "") {

    message.textContent = "Error : Please Make sure All the fields are filled before adding in an employee !";

    message.className = "error";

    return;
  }

  // Success message
  message.textContent = "Success : Employee Added!";

  message.className = "success";

  // Create employee object
  const employee = {
    id: id++,
    name: name,
    profession: profession,
    age: age
  };

  // Push into array
  employees.push(employee);

  // Clear inputs
  nameInput.value = "";
  professionInput.value = "";
  ageInput.value = "";

  // Render employees
  renderEmployees();
});


// Render Employees
function renderEmployees() {

  employeeList.innerHTML = "";

  if (employees.length === 0) {
    employeeList.innerHTML = "<p>0 Employees Added</p>";
    return;
  }

  employees.forEach((emp, index) => {

    const div = document.createElement("div");

    div.classList.add("employee");

    div.innerHTML = `
      <div>
        ${index + 1}. 
        Name: ${emp.name} 
        Profession: ${emp.profession} 
        Age: ${emp.age}
      </div>

      <button onclick="deleteEmployee(${emp.id})">
        Delete User
      </button>
    `;

    employeeList.appendChild(div);
  });
}


// Delete Employee
function deleteEmployee(employeeId) {

  employees = employees.filter(emp => emp.id !== employeeId);

  renderEmployees();
}