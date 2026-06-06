// const express=require("express")

// const app=express()

// app.get("/",(req,res)=>{
//     res.send("hello welcome")
// })
// app.listen(3000,()=>{
//     console.log("server running")
// })

// const express=require("express")

// const app=express()

// app.get("/",(req,res)=>{
//     res.send("hello ewlcom")
// })

// app.get("/home",(req,res)=>{
//     res.send("this is home page")
// })

// app.get("/about",(req,res)=>{
//     res.send("this is about page")
// })

// app.listen(3000,()=>{
// //     console.log("server running")
// // })
// const express = require("express");

// const app = express();

// const checkUser = (req, res, next) => {

//     console.log("Checking User");

//     next();

// };

// app.get("/admin", checkUser, (req, res) => {

//     res.send("Admin Page");

// });

// app.get("/", (req, res) => {

//     res.send("Home Page");

// });

// // app.listen(3000);

// const jwt = require("jsonwebtoken");

// const token = jwt.sign(
//   {
//     userId: 104,
//     role: "admin"
//   },
//   "mySecretKey",
//   {
//     expiresIn: "1h"
//   }
// );

// console.log(token);

// const mongoose = require("mongoose");

// // Connect to MongoDB
// mongoose.connect("mongodb://127.0.0.1:27017/myDB")
// .then(() => console.log("MongoDB Connected"))
// .catch(err => console.log(err));

// // Create Schema
// const userSchema = new mongoose.Schema({
//     name: String,
//     age: Number
// });

// // Create Model
// const User = mongoose.model("User", userSchema);

// // Insert Data
// async function createUser() {
//     const user = new User({
//         name: "John",
//         age: 25
//     });

//     await user.save();
//     console.log("User Saved");
// }

// createUser()
const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());
let users = [];


app.post("/users", (req, res) => {
    const { name, email, username } = req.body;

    const newUser = {
        id: users.length + 1,
        name,
        email,
        username
    };

    users.push(newUser);

    res.status(201).json({
        message: "User created successfully",
        user: newUser
    });
});


app.get("/users", (req, res) => {
    res.json(users);
});


app.get("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json(user);
});


app.put("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    const { name, email, username } = req.body;

    user.name = name || user.name;
    user.email = email || user.email;
    user.username = username || user.username;

    res.json({
        message: "User updated successfully",
        user
    });
});


app.delete("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const userIndex = users.findIndex(u => u.id === id);

    if (userIndex === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    const deletedUser = users.splice(userIndex, 1);

    res.json({
        message: "User deleted successfully",
        user: deletedUser[0]
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
