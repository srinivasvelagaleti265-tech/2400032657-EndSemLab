import React from "react";
import { students } from "../../data/students";
import "./StudentList.css";

const StudentList = () => {
  return (
    <div className="student-list">
      <h3>All Students</h3>
      <ul>
        {students.map(s => (
          <li key={s.id}>
            {s.name} — {s.dob}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;
