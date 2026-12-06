
import { useState, useEffect } from "react";

import StudentForm from "../components/StudentForm";
import StudentTable from "../components/StudentTable";

import {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent
} from "../services/studentService";

function StudentsPage() {

    const [students, setStudents] = useState([]);
    const [selectedStudent, setSelectedStudent] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // GET: Load students when page opens
    useEffect(() => {
        loadStudents();
    }, []);

    const loadStudents = async () => {

        try {
            setError("");

            const data = await getStudents();

            setStudents(data);

        } catch (err) {

            setError(err.message);

        } finally {

            setLoading(false);

        }
    };

    // POST / PUT: Save student
    const handleSave = async (student) => {

        try {

            setError("");

            if (selectedStudent) {

                await updateStudent(selectedStudent.id, student);

                alert("Student updated successfully");

            } else {

                await addStudent(student);

                alert("Student added successfully");

            }

            setSelectedStudent(null);

            await loadStudents();

        } catch (err) {

            setError(err.message);

        }
    };

    // Select student for editing
    const handleEdit = (student) => {
        setSelectedStudent(student);
    };

    // DELETE: Remove student
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this student?")) {
            return;
        }

        try {

            setError("");

            await deleteStudent(id);

            alert("Student deleted successfully");

            await loadStudents();

        } catch (err) {

            setError(err.message);

        }
    };

    // Cancel editing
    const handleCancel = () => {
        setSelectedStudent(null);
    };

    return (

        <div className="container">

            <h1>Student Management System</h1>

            <p className="subtitle">
                React + ASP.NET Core Web API
            </p>

            <StudentForm
                selectedStudent={selectedStudent}
                onSave={handleSave}
                onCancel={handleCancel}
            />

            {error && (
                <p className="error">{error}</p>
            )}

            {loading ? (

                <p>Loading students...</p>

            ) : (

                <StudentTable
                    students={students}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

            )}

        </div>
    );
}

export default StudentsPage;
