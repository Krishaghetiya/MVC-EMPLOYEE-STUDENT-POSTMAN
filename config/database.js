const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/MVC");

const db = mongoose.connection;

db.on('connected', (err)=>{
    if(err)
    {
        console.log("Database is not connected.");
        return false;
    }
    console.log("Database is connected...")
})

module.exports = {db}