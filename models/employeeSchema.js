const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
    employeeName: {
        type: String,
        required: true
    },
    employeeEmail: {
        type: String,
        required: true
    },
    employeePhone: {
        type: Number,
        required: true
    },
    employeePosition: {
        type: String,
        required: true
    },
    employeeSalary: {
        type: Number,
        required: true
    }
});

const Employee = mongoose.model("Employee", employeeSchema);
module.exports = Employee;
