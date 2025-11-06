fetch('sample.json')
  .then(response => response.json())
  .then(data => {
    console.log(data);
  })
  .catch(error => console.error('Error fetching JSON:', error));
const employeeList = document.getElementById('employee-list');
const form = document.getElementById('addEmployeeForm');

const API_URL = 'http://localhost:3000/employees'; 

async function fetchEmployees() {
  const res = await fetch(API_URL);
  const employees = await res.json();
  displayEmployees(employees);
}

function displayEmployees(employees) {
  employeeList.innerHTML = '';
  employees.forEach(emp => {
    const div = document.createElement('div');
    div.className = 'employee';
    div.innerHTML = `
      <span>${emp.name} - ${emp.position}</span>
      <button onclick="deleteEmployee(${emp.id})">Delete</button>
    `;
    employeeList.appendChild(div);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const position = document.getElementById('position').value;

  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, position })
  });

  form.reset();
  fetchEmployees();
});

async function deleteEmployee(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  fetchEmployees();
}

fetchEmployees();