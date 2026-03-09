const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());
const mongoURI = "mongodb+srv://vassu1424_db_user:vasanthi@fullstack.gm6lbpt.mongodb.net/vassuTech?retryWrites=true&w=majority&appName=Fullstack";

mongoose.connect(mongoURI)
    .then(() => console.log("MongoDB Atlas Connected Successfully!"))
    .catch(err => console.log("Connection Error: ", err));
const userSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});

const User = mongoose.model('User', userSchema);
app.post('/api/signup', async (req, res) => {
    try {
        const newUser = new User(req.body);
        await newUser.save();
        res.status(201).json({ message: "Registration Successful! Data saved in Cloud." });
    } catch (err) {
        res.status(400).json({ message: "Error: Email already exists or connection issue." });
    }
});
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email, password });
        if (user) {
            res.status(200).json({ message: "Login Success!", user });
        } else {
            res.status(401).json({ message: "Invalid Credentials!" });
        }
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});

app.listen(5000, () => console.log("Server running on port 5000"));