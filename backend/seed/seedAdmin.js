import dotenv from "dotenv";
dotenv.config();
import connectDB from "../config/db.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";

connectDB();

async function seed() {
  const email = "admin@example.com";
  const exists = await User.findOne({ email });
  if (exists) {
    console.log("Admin exists");
    process.exit(0);
  }
  const passwordHash = await bcrypt.hash("AdminPass123!", Number(process.env.BCRYPT_SALT) || 10);
  const admin = await User.create({ name: "Admin", email, passwordHash, role: "admin" });
  console.log("Admin created:", admin.email);
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
