import React from "react";

export default function StudentTable({ students, onEdit, onDelete }) {
  return (
    <table className="table-auto w-full mt-6 border-collapse border border-gray-300">
      <thead>
        <tr className="bg-gray-200">
          <th className="border px-4 py-2">Name</th>
          <th className="border px-4 py-2">Age</th>
          <th className="border px-4 py-2">Marks</th>
          <th className="border px-4 py-2">Percentage</th>
          <th className="border px-4 py-2">Division</th>
          <th className="border px-4 py-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student, index) => (
          <tr key={index}>
            <td className="border px-4 py-2">{student.name}</td>
            <td className="border px-4 py-2">{student.age}</td>
            <td className="border px-4 py-2">{student.marks.join(", ")}</td>
            <td className="border px-4 py-2">{student.percentage}%</td>
            <td className="border px-4 py-2">{student.division}</td>
            <td className="border px-4 py-2 space-x-2">
              <button
                onClick={() => onEdit(index)}
                className="bg-yellow-500 text-white px-3 py-1 rounded cursor-pointer"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(index)}
                className="bg-red-500 text-white px-3 py-1 rounded cursor-pointer"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
