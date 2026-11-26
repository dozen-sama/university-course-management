// env dotor zaasay haygaar holbogdono. holbolm heseg hugatsaa shaarddag tul await-r huleene. 

const mongoose = require("mongoose");
async function connectDB() {
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection error:", error.message);
        process.exit(1);
    }
}
module.exports = connectDB;