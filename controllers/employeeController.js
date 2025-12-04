const Employee = require("../models/employeeSchema");

const home = (req, res) => {
    return res.render("home");
};

const create = async (req, res) => {
    let data = req.body;
    let result = await Employee.create(data);
    res.send(result);
};

const Home = async (req, res) => {
    let data = await Employee.find();
    res.send(data);
};

const update = async (req, res) => {
    let { id } = req.params;
    let data = req.body;

    await Employee.findByIdAndUpdate(id, data);
    res.send("Updated Successfully");
};

const remove = async (req, res) => {
    let { id } = req.params;
    await Employee.findByIdAndDelete(id);
    res.send("Data Deleted Successfully...");
};

module.exports = { home, create, Home, update, remove };
