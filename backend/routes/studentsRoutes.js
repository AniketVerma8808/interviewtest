const express = require("express");

const {
  addStudent,
  getStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

const studentRouter = express.Router();

studentRouter.post("/add", addStudent);
studentRouter.get("/", getStudent);
studentRouter.put("/:id", updateStudent);
studentRouter.delete("/:id", deleteStudent);
