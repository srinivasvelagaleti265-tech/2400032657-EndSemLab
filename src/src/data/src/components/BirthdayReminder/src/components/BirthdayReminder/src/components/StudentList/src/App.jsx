import React from "react";
import BirthdayReminder from "./components/BirthdayReminder/BirthdayReminder";
import StudentList from "./components/StudentList/StudentList";
import "./App.css";

function App() {
  return (
    <div className="container">
      <BirthdayReminder />
      <StudentList />
    </div>
  );
}

export default App;
