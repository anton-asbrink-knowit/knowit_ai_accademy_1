export class Company {
    constructor(name) {
        if (!name) throw new Error("Company name is required");
        this.name = name;
        this.employees = []; // Array of User objects or user IDs
    }

    addEmployee(user) {
        if (!this.employees.find(e => e.id === user.id)) {
            this.employees.push(user);
        }
    }

    removeEmployee(userId) {
        this.employees = this.employees.filter(e => e.id !== userId);
    }

    hasEmployee(userId) {
        return this.employees.some(e => e.id === userId);
    }
}
