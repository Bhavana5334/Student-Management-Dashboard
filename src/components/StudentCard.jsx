function StudentCard({ student, deleteStudent }) {

  return (
    <div className="bg-white p-4 rounded shadow">

      <h3 className="text-lg font-semibold">{student.name}</h3>

      <p className="text-gray-600">
        Course: {student.course}
      </p>

      <p>
        Status:
        <span
          className={`ml-2 font-semibold ${
            student.status ? "text-green-600" : "text-red-600"
          }`}
        >
          {student.status ? "Active" : "Inactive"}
        </span>
      </p>

      <button
        onClick={() => deleteStudent(student.id)}
        className="mt-3 bg-red-500 text-white px-3 py-1 rounded"
      >
        Delete
      </button>

    </div>
  );
}

export default StudentCard;