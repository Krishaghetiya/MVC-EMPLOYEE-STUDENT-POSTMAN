const employeeValid = (req, res, next) => {
    const { employeeName, employeeEmail, employeePhone, employeePosition } = req.body;

    if (employeeName && employeeEmail && employeePhone && employeePosition) {
        return next();
    }

    return res.status(400).send("Invalid Employee Data.");
};

module.exports = employeeValid;