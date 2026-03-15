import StudentCard from "./StudentCard";

function StudentList({ students, deleteStudent, toggleStatus }) {

  if (students.length === 0) {
    return (
      <p className="text-center text-gray-500">
        No students added yet
      </p>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-4">

      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          deleteStudent={deleteStudent}
          toggleStatus={toggleStatus}
        />
      ))}

    </div>
  );
}

export default StudentList;