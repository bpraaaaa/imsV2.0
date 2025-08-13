import React, { useEffect, useState } from "react";
import styles from "./StudentManager.module.css";
import axios from "axios";

const StudentManager = () => {
  const [students, setStudents] = useState([]);
  const [studentProjects, setStudentProjects] = useState({});
  const [studentClasses, setStudentClasses] = useState({});
  const [expandedRows, setExpandedRows] = useState([]);
  const [showPassword, setShowPassword] = useState(false); // show/hide password toggle
  const [form, setForm] = useState({
    f_name: "",
    l_name: "",
    email: "",
    pass: "",
    role: "student",
  });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const baseURL = "http://localhost:8080";

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get(`${baseURL}/user/role/student`);
      setStudents(res.data);
    } catch (err) {
      setError("Failed to load students");
    }
  };

  const fetchStudentDetails = async (userId) => {
    try {
      const [projectsRes, classesRes] = await Promise.all([
        axios.get(`${baseURL}/project/member/${userId}`),
        axios.get(`${baseURL}/classes/student/${userId}`),
      ]);
      setStudentProjects((prev) => ({ ...prev, [userId]: projectsRes.data }));
      setStudentClasses((prev) => ({ ...prev, [userId]: classesRes.data }));
    } catch (err) {
      console.error("Error fetching student details", err);
    }
  };

  const toggleRow = (userId) => {
    if (expandedRows.includes(userId)) {
      setExpandedRows(expandedRows.filter((id) => id !== userId));
    } else {
      setExpandedRows([...expandedRows, userId]);
      if (!studentProjects[userId] && !studentClasses[userId]) {
        fetchStudentDetails(userId);
      }
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = async () => {
    const { f_name, l_name, email, pass } = form;
    if (!f_name || !l_name || !email || !pass) {
      setError("All fields are required");
      return;
    }

    // Email domain validation
    if (!form.email.endsWith("@pes.com")) {
      setError("Email must end with @pes.com");
      return;
    }

    try {
      await axios.post(`${baseURL}/user/add`, form);
      setSuccess("Student added successfully");
      setForm({ f_name: "", l_name: "", email: "", pass: "", role: "student" });
      setError("");
      fetchStudents();
    } catch (err) {
      setError(err.response?.data || "Failed to add student");
      setSuccess("");
    }
  };

  const handleEdit = (student) => {
    setEditId(student.user_id);
    setForm({
      f_name: student.f_name,
      l_name: student.l_name,
      email: student.email,
      pass: "",
      role: "student",
    });
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`${baseURL}/user/update/${editId}`, form);
      setSuccess("Student updated successfully");
      setForm({ f_name: "", l_name: "", email: "", pass: "", role: "student" });
      setEditId(null);
      setError("");
      fetchStudents();
    } catch (err) {
      setError(err.response?.data || "Failed to update student");
      setSuccess("");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?"))
      return;
    try {
      await axios.delete(`${baseURL}/user/delete/${id}`);
      setSuccess("Student deleted successfully");
      fetchStudents();
    } catch (err) {
      setError("Failed to delete student");
      setSuccess("");
    }
  };

  const handleCancel = () => {
    setEditId(null);
    setForm({ f_name: "", l_name: "", email: "", pass: "", role: "student" });
    setError("");
    setSuccess("");
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Student Management</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      {/* Add / Edit Student Form */}
      <div className={styles.form}>
        <input
          name="f_name"
          placeholder="First Name"
          value={form.f_name}
          onChange={handleChange}
        />
        <input
          name="l_name"
          placeholder="Last Name"
          value={form.l_name}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        {/* <input type="password" name="pass" placeholder="Password" value={form.pass} onChange={handleChange} /> */}
        <div className={styles.passwordWrapper}>
          <input
            type={showPassword ? "text" : "password"}
            name="pass"
            placeholder="Password"
            value={form.pass}
            onChange={handleChange}
          />
          <span
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className={styles.toggleButton}
          >
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>
      </div>

      {editId ? (
        <>
          <button onClick={handleUpdate}>Update Student</button>
          <button onClick={handleCancel} className={styles.cancelBtn}>
            Cancel
          </button>
        </>
      ) : (
        <button onClick={handleAdd}>Add Student</button>
      )}

      {/* Students Table */}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <React.Fragment key={s.user_id}>
              <tr>
                <td>
                  {s.f_name} {s.l_name}
                </td>
                <td>{s.email}</td>
                <td>
                  <button onClick={() => handleEdit(s)}>Edit</button>
                  <button
                    className={styles.dangerBtn}
                    onClick={() => handleDelete(s.user_id)}
                    style={{ marginLeft: "8px", backgroundColor: "red" }}
                  >
                    Delete
                  </button>
                </td>
                <td>
                  <button
                    className={styles.secondaryBtn}
                    onClick={() => toggleRow(s.user_id)}
                  >
                    {expandedRows.includes(s.user_id)
                      ? "Hide Details"
                      : "View Details"}
                  </button>
                </td>
              </tr>
              {expandedRows.includes(s.user_id) && (
                <tr>
                  <td colSpan="4">
                    <div className={styles.detailsSection}>
                      <h4>Projects:</h4>
                      {studentProjects[s.user_id]?.length > 0
                        ? studentProjects[s.user_id].map((p) => (
                            <div key={p.proj_id}>
                              {p.proj_name} (Supervisor: {p.supervisor?.f_name}{" "}
                              {p.supervisor?.l_name})
                            </div>
                          ))
                        : "No projects"}
                      <h4 style={{ marginTop: "10px" }}>Class:</h4>
                      {studentClasses[s.user_id]
                        ? `${studentClasses[s.user_id].std}-${
                            studentClasses[s.user_id].division
                          } (Teacher: ${
                            studentClasses[s.user_id].teacher?.f_name
                          } ${studentClasses[s.user_id].teacher?.l_name})`
                        : "No class"}
                    </div>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
          {students.length === 0 && (
            <tr>
              <td colSpan="4">No students found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentManager;
