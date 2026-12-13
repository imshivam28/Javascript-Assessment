

const employees = [
    {
        name: "John",
        department: "Engineering",
        position: "Frontend Developer"
    },
    {
        name: "Sarah",
        department: "Marketing",
        position: "Marketing Officer"
    },
    {
        name: "David",
        department: "Engineering",
        position: "Backend Developer"
    },
    {
        name: "Mary",
        department: "Human Resources",
        position: "HR Assistant"
    }
];



const employeeList = document.getElementById("employeeList");

const searchInput = document.getElementById("searchInput");

const departmentFilter = document.getElementById("departmentFilter");

const totalEmployees = document.getElementById("totalEmployees");

const noResults = document.getElementById("noResults");



function displayEmployees(employeeData) {


    employeeList.innerHTML = "";



    totalEmployees.textContent = employeeData.length;



    if (employeeData.length === 0) {

        noResults.style.display = "block";

        return;

    }

    else {

        noResults.style.display = "none";

    }

    employeeData.forEach(function(employee) {


        const card = document.createElement("div");

        card.className = "employee-card";


        const name = document.createElement("h3");

        name.textContent = employee.name;

        const department = document.createElement("p");

        department.textContent =
            "Department: " + employee.department;

        const position = document.createElement("p");

        position.textContent =
            "Position: " + employee.position;


        card.appendChild(name);

        card.appendChild(department);

        card.appendChild(position);


        employeeList.appendChild(card);

    });

}


function filterEmployees() {


    const searchValue = searchInput.value.toLowerCase().trim();



    const selectedDepartment = departmentFilter.value;



    const filteredEmployees = employees.filter(function(employee) {

     

        const matchesName = employee.name
            .toLowerCase()
            .includes(searchValue);



        const matchesDepartment =
            selectedDepartment === "All" ||
            employee.department === selectedDepartment;


        return matchesName && matchesDepartment;

    });



    displayEmployees(filteredEmployees);

}


searchInput.addEventListener("input", filterEmployees);


departmentFilter.addEventListener("change", filterEmployees);


displayEmployees(employees);
