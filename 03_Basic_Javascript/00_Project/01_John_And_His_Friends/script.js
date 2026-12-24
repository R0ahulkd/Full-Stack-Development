/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

// Prints one employee as a single readable line
function printEmployee(employee) {
  console.log(
    `id : ${employee.id}, Name : ${employee.name}, Age : ${employee.age}, Profession : ${employee.profession}`
  );
}

// 1. Print developers using map
function PrintDeveloperbyMap() {
  arr.map((employee) => {
    if (employee.profession === "developer") {
      printEmployee(employee);
    }
    return employee;
  });
}

// 2. Print developers using forEach
function PrintDeveloperbyForEach() {
  arr.forEach((employee) => {
    if (employee.profession === "developer") {
      printEmployee(employee);
    }
  });
}

// 3. Add a new employee
function addData() {
  const newEmployee = { id: 4, name: "Neel", age: "27", profession: "Engineer" };

  // Avoid adding the same employee again on repeated clicks
  const exists = arr.some((employee) => employee.id === newEmployee.id);
  if (!exists) {
    arr.push(newEmployee);
  }

  arr.forEach(printEmployee);
}

// 4. Remove admin
function removeAdmin() {
  arr = arr.filter((employee) => employee.profession !== "admin");
  arr.forEach(printEmployee);
}

// 5. Concatenate two arrays
function concatenateArray() {
  const newArr = [
    { id: 7, name: "Ravi", age: "28", profession: "developer" },
    { id: 5, name: "Kumar", age: "24", profession: "admin" },
    { id: 6, name: "Lokesh", age: "28", profession: "manager" },
  ];

  const combinedArr = arr.concat(newArr);
  combinedArr.forEach(printEmployee);
}