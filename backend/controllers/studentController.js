const studentRouter = require("express").Router();
const Students = require("../models/Students");

const addStudent = async (req,res) => {
    try {
        const students = await Students.insertMany(req.body);
        res.status(201).json(students)
    } catch (error) {
        res.status(500).json({message:"failed to add students"})
    }
    
}

const getStudent = async (req, res) => {
  try {
    const students = await Students.find();
    res.status(201).json(students);
  } catch (error) {
    res.status(500).json({ message: "failed to fetch students" });
  }
};

const updateStudent = async (req, res) => {
  try {
    const students = await Students.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.status(201).json(students);
  } catch (error) {
    res.status(500).json({ message: "update failed" });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const {ids} = req.body
    await Students.deleteMany({_id:{$in:ids}})
    res.status(201).json({message:"update student"});
  } catch (error) {
    res.status(500).json({ message: "failed to add students" });
  }
};

module.exports={getStudent,addStudent,updateStudent,deleteStudent}