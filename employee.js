// Завдання 3: Клас "Працівник" і таблиця
class Employee {
  constructor(name, position, department) {
    this.name = name;
    this.position = position;
    this.department = department;
  }
}

class EmpTable {
  constructor(employees) {
    this.employees = employees;
  }

  getHtml() {
    let html = `<table><thead><tr><th>Ім’я</th><th>Посада</th><th>Відділ</th></tr></thead><tbody>`;
    for (let emp of this.employees) {
      html += `<tr><td>${emp.name}</td><td>${emp.position}</td><td>${emp.department}</td></tr>`;
    }
    html += `</tbody></table>`;
    return html;
  }
}

const employees = [
  new Employee("Олена", "Менеджер", "Відділ продажів"),
  new Employee("Ігор", "Маркетолог", "Відділ маркетингу"),
  new Employee("Марія", "Касир", "Обслуговування")
];

const table = new EmpTable(employees);
document.getElementById("employee-table").innerHTML = table.getHtml();