
const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./Models/User");

async function makeAdmin() {
  try {
    const email = process.argv[2];

    if (!email) {
      console.log("Usage: node makeAdmin.js your-email@example.com");
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI);

    const user = await User.findOneAndUpdate(
      { email: email.trim().toLowerCase() },
      { $set: { role: "admin" } },
      { new: true }
    );

    if (!user) {
      console.log("User not found. Register this account first.");
      return;
    }

    console.log("Admin account created successfully!");
    console.log("Name:", user.name);
    console.log("Email:", user.email);
    console.log("Role:", user.role);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

makeAdmin();
