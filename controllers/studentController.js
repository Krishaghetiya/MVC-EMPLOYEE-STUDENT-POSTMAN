const Student = require("../models/studentSchema");

const home = (req, res) => {
    return res.render("home");
};

const create = async (req, res) => {
    let data = req.body;
    let result = await Student.create(data);
    res.send(result);
};

const Home = async (req, res) => {
    let data = await Student.find();
    res.send(data);
};

const update = async (req, res) => {
    let { id } = req.params;
    let data = req.body;

    await Student.findByIdAndUpdate(id, data);
    res.send("Updated Successfully");
};

const remove = async (req, res) => {
    let { id } = req.params;
    await Student.findByIdAndDelete(id);
    res.send("Data Deleted Successfully...");
};

module.exports = { home, create, Home, update, remove };
