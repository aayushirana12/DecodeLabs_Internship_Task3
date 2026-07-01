const mongoose = require("mongoose");

// ===================================================
// PILLAR 2: THE BRIDGE - Integration & Connection
// ===================================================
// Uses Mongoose (an ORM/ODM) instead of native driver
// (matches PDF page 11: ORMs give type-safety + productivity)

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Database Connection Error: ${error.message}`);
    process.exit(1); // exit process with failure
  }
};

module.exports = connectDB;
