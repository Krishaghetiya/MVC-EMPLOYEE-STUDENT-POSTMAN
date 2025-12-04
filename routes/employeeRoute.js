const { Router } = require("express");
const { home, create, Home, update, remove } = require("../controllers/employeeController");
const  valid  = require("../middleware/employeeValid");

const route = Router();

route.get("/home", home);

route.post("/create", valid, create);
route.patch("/update/:id", update);
route.delete("/delete/:id", remove);
route.get("/user", Home);

module.exports = { route };
