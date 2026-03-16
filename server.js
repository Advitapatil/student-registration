const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

let users = [];

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/login.html");
});

app.get("/register", (req, res) => {
    res.sendFile(__dirname + "/register.html");
});

// Student Registration
app.post("/register", (req, res) => {
    const { name, email, password } = req.body;

    users.push({ name, email, password });

    res.send("Registration Successful! <br><a href='/'>Click here to Login</a>");
});

// Login
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const user = users.find(
        u => u.email === email && u.password === password
    );

    if (user) {
        res.sendFile(__dirname + "/courses.html");
    } 
    else {
        res.send("Invalid Email or Password");
    }
});

// Course Registration
app.post("/courses", (req, res) => {

    let courses = req.body.course;

    if (!courses) {
        return res.send("No course selected");
    }

    // Convert to array if only one course selected
    if (!Array.isArray(courses)) {
        courses = [courses];
    }

    const count = courses.length;

    res.send("You have successfully registered for " + count + " course(s).");
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});