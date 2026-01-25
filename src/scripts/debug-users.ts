import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectMongoDB } from '../config/mongodb';
import User from '../models/User';

dotenv.config();

async function main() {
  await connectMongoDB();
  const users = await User.find().select('user_id user_name user_type email is_active').lean();
  console.log(JSON.stringify(users, null, 2));
  await mongoose.disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
