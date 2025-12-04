const { Router } = require("express");

const { route: studentRoute } = require("./studentRoute");
const { route: employeeRoute } = require("./employeeRoute");

const mainRoute = Router();

mainRoute.use("/student", studentRoute);
mainRoute.use("/employee", employeeRoute);

module.exports = { mainRoute };

