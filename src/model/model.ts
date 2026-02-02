import { Employee } from "../utilis/management.interface"


class EmployeeModel {
  private employees: Employee[] = []

  create(employee: Employee): Employee {
    this.employees.push(employee)
    return employee
  }

  findAll(): Employee[] {
    return this.employees
  }

  findById(id: number): Employee | undefined {
    return this.employees.find(emp => emp.id === id)
  }

  update(id: number, data: Partial<Employee>): Employee | null {
    const index = this.employees.findIndex(emp => emp.id === id)
    if (index === -1) return null
    this.employees[index] = { ...this.employees[index], ...data }
    return this.employees[index]
  }

  delete(id: number): boolean {
    const length = this.employees.length
    this.employees = this.employees.filter(emp => emp.id !== id)
    return this.employees.length !== length
  }
}

export default new EmployeeModel()
