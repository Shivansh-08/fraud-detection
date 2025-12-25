const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Connected to DB...");
    
    // Check if admin exists
    const existingAdmin = await User.findOne({ username: "admin" });
    if (existingAdmin) {
      console.log("⚠️ Admin user already exists!");
      process.exit();
    }

    // Create new Admin
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("password123", salt);
    
    await User.create({ username: "admin", password: hashedPassword });
    console.log("✅ Admin user created successfully!");
    console.log("👉 Username: admin");
    console.log("👉 Password: password123");
    process.exit();
  })
  .catch(err => console.log(err));