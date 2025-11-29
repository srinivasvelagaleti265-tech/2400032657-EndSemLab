import React, { useEffect, useState } from "react";
import { students } from "../../data/students";
import "./BirthdayReminder.css";

const BirthdayReminder = () => {
  const [todayBirthdays, setTodayBirthdays] = useState([]);

  useEffect(() => {
    const today = new Date();
    const month = today.getMonth() + 1;
    const day = today.getDate();

    const birthdays = students.filter(student => {
      const dob = new Date(student.dob);
      return dob.getDate() === day && dob.getMonth() + 1 === month;
    });

    setTodayBirthdays(birthdays);
  }, []);

  return (
    <div>
      {todayBirthdays.length > 0 && (
        <div className="toast">
          <strong>🎉 Birthday Today!</strong>
          <ul>
            {todayBirthdays.map(s => (
              <li key={s.id}>{s.name} 🎂</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default BirthdayReminder;
