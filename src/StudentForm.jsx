import { useState } from "react";

const empty = { name: "", id: "", course: "" };

export default function StudentForm({ onAdd }) {
  const [form, setForm] = useState(empty);

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const student = {
      name: form.name.trim(),
      id: form.id.trim(),
      course: form.course.trim(),
    };
    if (!student.name || !student.id || !student.course) {
      alert("Please fill in all fields.");
      return;
    }
    if (onAdd(student)) setForm(empty);
  };

  return (
    <form onSubmit={submit}>
      <input name="name" placeholder="Name" value={form.name} onChange={change} />
      <input name="id" placeholder="Student ID" value={form.id} onChange={change} />
      <input name="course" placeholder="Course" value={form.course} onChange={change} />
      <button>Add Student</button>
    </form>
  );
}