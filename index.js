const express = require("express");
const { mainRoute } = require("./routes/mainRoutes");   // <-- IMPORTANT
const db = require("./config/database");
const port = 7000;

const app = express();
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

// Use the combined route
app.use("/", mainRoute);

app.listen(port, (err) => {
    if (err) {
        console.log("Server is not started...");
        return;
    }
    console.log("Server started successfully!");
    console.log(`http://localhost:${port}`);
});
