import { useState } from "react";

function StudentForm({ addStudent }) {

  const [form, setForm] = useState({
    name: "",
    course: "",
    status: true
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  const toggleStatus = () => {
    setForm({
      ...form,
      status: !form.status
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.course) {
      setError("All fields are required");
      return;
    }

    addStudent({
      id: Date.now(),
      name: form.name,
      course: form.course,
      status: form.status
    });

    setForm({
      name: "",
      course: "",
      status: true
    });

    setError("");
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">

      <h2 className="text-xl font-semibold mb-4">
        Add Student
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="course"
          placeholder="Course"
          value={form.course}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        {/* Toggle Switch */}
        <div className="flex items-center gap-4">

          <span className="font-medium">Status</span>

          <button
            type="button"
            onClick={toggleStatus}
            className={`w-14 h-7 flex items-center rounded-full p-1 transition ${
              form.status ? "bg-green-500" : "bg-gray-400"
            }`}
          >
            <div
              className={`bg-white w-5 h-5 rounded-full shadow-md transform transition ${
                form.status ? "translate-x-7" : ""
              }`}
            />
          </button>

          <span className="font-semibold">
            {form.status ? "Active" : "Inactive"}
          </span>

        </div>

        <button
          className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Add Student
        </button>

        {error && (
          <p className="text-red-500">{error}</p>
        )}

      </form>

    </div>
  );
}

export default StudentForm;