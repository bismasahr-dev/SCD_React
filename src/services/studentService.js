const API_URL = "https://localhost:7202/api/Students";

// GET: Get all students
export const getStudents = async () => {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Unable to fetch students");
    }

    return await response.json();
};

// GET: Get student by ID
export const getStudentById = async (id) => {
    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error("Student not found");
    }

    return await response.json();
};

// POST: Add new student
export const addStudent = async (student) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    });

    if (!response.ok) {
        throw new Error("Unable to add student");
    }

    return await response.json();
};

// PUT: Update existing student
export const updateStudent = async (id, student) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: id,
            name: student.name,
            email: student.email
        })
    });

    if (!response.ok) {
        throw new Error("Unable to update student");
    }
};

// DELETE: Delete student
export const deleteStudent = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Unable to delete student");
    }
};
