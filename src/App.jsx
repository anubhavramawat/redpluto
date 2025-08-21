import { useEffect, useState } from "react";
import React from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import Modal from "./components/Modal";

export default function App() {
  const [students, setStudents] = useState(() => {
  const savedData = localStorage.getItem("students");
  return savedData ? JSON.parse(savedData) : [];
});
  const [editingIndex, setEditingIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDivision, setFilterDivision] = useState("");
  const [modal, setModal] = useState({ show: false, message: "", confirmAction: null });

  // Load from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem("students");
    if (savedData) {
      setStudents(JSON.parse(savedData));
    }
  }, []);

  // Save to localStorage on students update
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleAddStudent = (student) => {
    let updatedStudents;
    if (editingIndex !== null) {
      updatedStudents = [...students];
      updatedStudents[editingIndex] = student;
      setStudents(updatedStudents);
      setEditingIndex(null);
      showModal("Student updated successfully!");
    } else {
      updatedStudents = [...students, student];
      setStudents(updatedStudents);
      showModal("Student added successfully!");
    }
    localStorage.setItem("students", JSON.stringify(updatedStudents));
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
  };

  const handleDelete = (index) => {
    showModal("Are you sure you want to delete this student?", () => {
      const updated = students.filter((_, i) => i !== index);
      setStudents(updated);
      localStorage.setItem("students", JSON.stringify(updated));
    }, true);
  };

  // Filter logic
  const filteredStudents = students.filter((student) => {
    const matchesName = student.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDivision = filterDivision ? student.division === filterDivision : true;
    return matchesName && matchesDivision;
  });

  const showModal = (message, confirmAction = null, confirmMode = false) => {
    setModal({ show: true, message, confirmAction: confirmMode ? confirmAction : null });
  };

  const closeModal = () => {
    setModal({ show: false, message: "", confirmAction: null });
  };

  const confirmModalAction = () => {
    if (modal.confirmAction) {
      modal.confirmAction();
    }
    closeModal();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">Students Data Entry</h1>

      {/* Form */}
      <StudentForm
        onSubmit={handleAddStudent}
        editingStudent={editingIndex !== null ? students[editingIndex] : null}
      />

      {/* Search & Filter */}
      <div className="flex gap-4 mt-6">
        <input
          type="text"
          placeholder="Search by Name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 rounded w-1/2"
        />
        <select
          value={filterDivision}
          onChange={(e) => setFilterDivision(e.target.value)}
          className="border p-2 rounded cursor-pointer"
        >
          <option value="">All Divisions</option>
          <option value="First">First</option>
          <option value="Second">Second</option>
          <option value="Third">Third</option>
          <option value="Fail">Fail</option>
        </select>
      </div>

      {/* Table */}
      <StudentTable
        students={filteredStudents}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Modal */}
      {modal.show && (
        <Modal
          message={modal.message}
          onClose={closeModal}
          onConfirm={modal.confirmAction ? confirmModalAction : null}
        />
      )}
    </div>
  );
}
