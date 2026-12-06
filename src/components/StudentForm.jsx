
import { useState, useEffect } from "react";

function StudentForm({ selectedStudent, onSave, onCancel }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    // Fill form when editing
    useEffect(() => {

        if (selectedStudent) {
            setName(selectedStudent.name);
            setEmail(selectedStudent.email);
        } else {
            setName("");
            setEmail("");
        }

    }, [selectedStudent]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name.trim() || !email.trim()) {
            alert("Please enter name and email");
            return;
        }

        onSave({
            name: name,
            email: email
        });
    };

    return (
        <div className="form-box">

            <h2>
                {selectedStudent ? "Update Student" : "Add Student"}
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <button type="submit">
                    {selectedStudent ? "Update" : "Add Student"}
                </button>

                {selectedStudent && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="cancel-btn"
                    >
                        Cancel
                    </button>
                )}

            </form>

        </div>
    );
}

export default StudentForm;
