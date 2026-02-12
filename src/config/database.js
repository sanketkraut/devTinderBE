const mongoose = require("mongoose");
const MONGO_URL =
  process.env.MONGO_URL ||
  "mongodb+srv://rautsk22_db_user:dbUserTestPassword@devtindercluster.3pp8crm.mongodb.net/devTinder";

const connectDB = async () => {
  await mongoose.connect(MONGO_URL);
};

module.exports = connectDB;
