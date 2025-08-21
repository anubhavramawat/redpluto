import { useEffect, useState } from "react";
import React from "react";

export default function StudentForm({ onSubmit, editingStudent }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [marks, setMarks] = useState(["", "", "", "", ""]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setAge(editingStudent.age);
      setMarks(editingStudent.marks);
    }
  }, [editingStudent]);

  const handleMarkChange = (index, value) => {
    const updated = [...marks];
    updated[index] = value;
    setMarks(updated);
  };

  const calculatePercentage = () => {
    const total = marks.reduce((sum, m) => sum + Number(m || 0), 0);
    return (total / 500) * 100;
  };

  const getDivision = (percentage) => {
    if (percentage >= 60) return "First";
    if (percentage >= 45) return "Second";
    if (percentage >= 33) return "Third";
    return "Fail";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !age || marks.some((m) => m === "")) {
      setError("All fields are required");
      return;
    }
    if (isNaN(age) || age <= 0) {
      setError("Age must be a positive number");
      return;
    }
    if (marks.some((m) => isNaN(m) || m < 0 || m > 100)) {
      setError("Marks must be numbers between 0 and 100");
      return;
    }

    const percentage = calculatePercentage();
    const division = getDivision(percentage);

    const studentData = { name, age, marks, percentage: percentage.toFixed(2), division };
    onSubmit(studentData);

    // Reset form
    setName("");
    setAge("");
    setMarks(["", "", "", "", ""]);
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 shadow rounded">
      {error && <p className="text-red-500 mb-2">{error}</p>}
      <div className="mb-2">
        <label className="block font-semibold">Name:</label>
        <input
          type="text"
          className="border p-2 w-full rounded"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="mb-2">
        <label className="block font-semibold">Age:</label>
        <input
          type="number"
          className="border p-2 w-full rounded"
          placeholder="Enter your age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
      </div>
      <div className="mb-2">
        <label className="block font-semibold">Marks:</label>
        <div className="grid grid-cols-5 gap-2">
          {marks.map((mark, i) => (
            <input
              key={i}
              type="number"
              className="border p-2 rounded"
              placeholder={`Subject ${i + 1}`}
              value={mark}
              onChange={(e) => handleMarkChange(i, e.target.value)}
            />
          ))}
        </div>
      </div>
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded mt-3 hover:bg-blue-600 cursor-pointer"
      >
        {editingStudent ? "Update Student" : "Add Student"}
      </button>
    </form>
  );
}
