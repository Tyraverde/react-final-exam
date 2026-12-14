import { useState } from "react";
import StudentForm from "./StudentForm";
import StudentList from "./StudentList";
import "./App.css";

export default function App() {
  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    if (students.some((s) => s.id === student.id)) {
      alert("Student ID already exists.");
      return false;
    }
    setStudents([...students, student]);
    return true;
  };

  const deleteStudent = (id) =>
    setStudents(students.filter((s) => s.id !== id));

  return (
    <main>
      <h1>Student Information</h1>
      <StudentForm onAdd={addStudent} />
      <StudentList students={students} onDelete={deleteStudent} />
      <button onClick={() => setStudents([])}>Clear All</button>
    </main>
  );
}