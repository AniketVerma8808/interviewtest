import React from "react";
import { useState, useEffect } from "react";

const Student = () => {
  const [students, setStudents] = useState([]);

  useEffect(()=>{
    //   const fatchStudents= async () => {
    //       try {
    //       const st
            
    //     } catch (error) {
    //         console.log(error)
    //     }
    // }
    // fatchStudents()
      api.get("/students").then((res) => setStudents(res.data));
  },[])

  return (
    <div>
      <h2>Students</h2>
      <div></div>
      <table>
        <thead>
          <tr>
            <th>name</th>
            <th>Email</th>
            <th>phone</th>
            <th>age</th>
          </tr>
        </thead>
        <tbody>
          {students.map((stu) => (
            <tr key={stu._id}>
              <td>{stu.name}</td>
              <td>{stu.email}</td>
              <td>{stu.phone}</td>
              <td>{stu.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Student;
