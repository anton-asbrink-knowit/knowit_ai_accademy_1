import { Company } from '../models/Company.js';

class CompanyManager {
    constructor() {
        this.companies = [];
    }

    registerCompany(name) {
        if (!name) throw new Error("Company name is required");

        const existing = this.companies.find(c => c.name === name);
        if (existing) {
            throw new Error(`Company "${name}" already exists`);
        }

        const company = new Company(name);
        this.companies.push(company);
        return company;
    }

    getCompany(name) {
        return this.companies.find(c => c.name === name);
    }

    getCompanies() {
        return this.companies;
    }

    addEmployeeToCompany(companyName, user) {
        const company = this.getCompany(companyName);
        if (!company) throw new Error(`Company "${companyName}" not found`);
        company.addEmployee(user);
    }

    getCompanyForUser(userId) {
        return this.companies.find(c => c.hasEmployee(userId));
    }
}

export const companyManager = new CompanyManager();
