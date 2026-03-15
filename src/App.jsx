import { useState } from "react";
import ReactDOM from "react-dom/client"
import Header from "./components/Header";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

function App() {

  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  const deleteStudent = (id) => {
    const updated = students.filter((s) => s.id !== id);
    setStudents(updated);
  };

  const toggleStatus = (id) => {
    const updated = students.map((s) =>
      s.id === id ? { ...s, status: !s.status } : s
    );

    setStudents(updated);
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <Header />

      <div className="max-w-5xl mx-auto p-6">

        <StudentForm addStudent={addStudent} />

        <StudentList
          students={students}
          deleteStudent={deleteStudent}
          toggleStatus={toggleStatus}
        />

      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<App/>)
