const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const mongoose = require("mongoose");
const mainRouter = require("./router/main.router");

const app = express();
app.use(express.json()); 

app.use("/api", mainRouter);

async function bootstrap() {
    try {
        await mongoose.connect(process.env.dbUri);
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => console.log(`Server is running on port ${PORT}`)); 
    } catch (err) {
        console.log("DB connection error"); 
    }
}
bootstrap();