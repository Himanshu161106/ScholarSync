const express=require("express");

const router=express.Router();

const Student=require("../models/students");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const validateStudent = require("../middleware/validateStudent");
const validatePatch = require("../middleware/validatePatch");

//retrieve all the students.
router.get("/students",authMiddleware,roleMiddleware(["admin"]),async (req,res)=>{
    try{
        const students=await Student.find();//student.find used to retrieve all students from mongodb.
        res.json(students);
    }catch(error){

        res.status(500).json({
            message:error.message
        });
    }

    

});

//get student by id
router.get("/students/:id",authMiddleware,roleMiddleware(["admin"," student"]),async (req,res)=>{
    try{

    
    const student=await Student.findById(req.params.id);
    if(!student){
        res.status(404).json({
            message:"Student not found"
        });
    }
    res.json(student);
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }


});

//add a new student
router.post("/students",authMiddleware,roleMiddleware(["admin"]),validateStudent,async (req,res)=>{
    try{
        console.log("POST STUDENT ROUTE REACHED");
        const student=await Student.create(req.body);

        res.status(201).json({
            message:"Student added sucessfully",
            student
        });

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }

    
});

//to chamge the students information if necessary.
router.put("/students/:id",authMiddleware, roleMiddleware(["admin"]),validateStudent,async (req, res) => {
    try{
        const student=await Student.findByIdAndUpdate(
            req.params.id,//gets the student id from url.
            req.body,//contains updated student information.
            {
                returnDocument: "after",//returns updated student document.
                runValidators:true
            }
        );
        if(!student){
            return res.status(404).json({
                message:"Student not found"
            });
        }
        res.json({
            message:"Student updated sucessfully",
            student
        

        });

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
    
    
});

//update a specific field in body;
router.patch("/students/:id",authMiddleware,roleMiddleware(["admin"]),validatePatch, async (req, res) => {
    
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },//set means update specific field in an object
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student partially updated successfully",
            student
        });

    } catch (error) {

        console.error(error);
        res.status(500).json({
            message: error.message
        });
    }
});

router.delete("/students/:id",authMiddleware,roleMiddleware(["admin"]), async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully",
            student
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

   
console.log("Student routes loaded");


module.exports=router;