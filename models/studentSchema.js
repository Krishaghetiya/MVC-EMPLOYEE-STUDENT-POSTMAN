const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    studentName: {
        type: String,
        required: true
    },
    studentEmail: {
        type: String,
        required: true
    },
    studentNumber: {
        type: Number,
        required: true
    },
    enrollmentNo: {
        type: String,
        required: true
    },
    course: {
        type: String,
        required: true
    },
    semester: {
        type: Number,
        required: true
    }
});

const Student = mongoose.model("Student", studentSchema);
module.exports = Student;
