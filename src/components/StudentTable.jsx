
function StudentTable({ students, onEdit, onDelete }) {

    return (
        <div className="table-box">

            <h2>Students List</h2>

            {students.length === 0 ? (
                <p>No students found.</p>
            ) : (

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {students.map((student) => (

                            <tr key={student.id}>

                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.email}</td>

                                <td>
                                    <button
                                        className="edit-btn"
                                        onClick={() => onEdit(student)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => onDelete(student.id)}
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>

                        ))}

                    </tbody>
                </table>

            )}

        </div>
    );
}

export default StudentTable;
