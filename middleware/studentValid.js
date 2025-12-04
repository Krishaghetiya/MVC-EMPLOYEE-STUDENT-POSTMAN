const studentValid = (req, res, next) => {
    const { studentName, studentEmail, studentNumber, enrollmentNo, course, semester } = req.body;

    if (studentName && studentEmail && studentNumber && enrollmentNo && course && semester) {
        return next();
    }

    return res.status(400).send("Invalid Student Data.");
};

module.exports = studentValid;