const express=require("express");
const app=express();

const studentRoute =require("./routes/studentRoutes.js");
const authRoutes=require("./routes/authroutes.js")
require("dotenv").config();
const connectDB=require("./config/database.js");


app.use(express.json());

app.use("/api",studentRoute);
app.use("/api/auth", authRoutes);




app.get("/",(req,res)=>{
    res.send("welcome to student management system!");
});

app.get("/about",(req,res)=>{
    res.send("this is our student management system api!");
});


app.get("/test-error",(req,res,next)=>{
    const error=new Error("testing error handling");
    error.status=500;
    next(error);
});

app.use((err,req,res,next)=>{
    res.status(err.status||500).json({
        message:err.message
    })

})

const startServer = async () => {
    try {
        await connectDB();

        app.listen(3001, () => {
            console.log("Server running on port 3001");
        });
    } catch (error) {
        console.log("Server startup failed:", error.message);
    }
};

startServer();
