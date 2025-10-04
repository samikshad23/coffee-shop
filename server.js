// // server.js

// const express = require('express');
// const bodyParser = require('body-parser');
// const bcrypt = require('bcryptjs');
// const cors = require('cors');

// // Dummy database (for the sake of example)
// const usersDB = [
//     {
//         username: "john_doe",
//         passwordHash: "$2a$10$KvNh6f9eFyq6wdpsU1HNOQveBiCpukZC.8x3bO2S7GeBGwJ5WaK6m" // Example password: "password123"
//     }
// ];

// const app = express();

// // Middleware
// app.use(cors());
// app.use(bodyParser.urlencoded({ extended: true }));
// app.use(bodyParser.json());

// // POST route for login
// app.post('/login_process.php', (req, res) => {
//     const { username, password } = req.body;

//     // Find the user by username
//     const user = usersDB.find(u => u.username === username);

//     if (!user) {
//         return res.status(400).json({ message: "Username not found" });
//     }

//     // Compare the provided password with the hashed password in the database
//     bcrypt.compare(password, user.passwordHash, (err, isMatch) => {
//         if (err) {
//             return res.status(500).json({ message: "Internal server error" });
//         }

//         if (isMatch) {
//             return res.json({ message: "Login successful" });
//         } else {
//             return res.status(400).json({ message: "Invalid password" });
//         }
//     });
// });

// // Start the server
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });
