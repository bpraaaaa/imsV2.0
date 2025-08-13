import styles from "./TeacherManager.module.css";

import React, { useEffect, useState } from "react";
import axios from "axios";

const TeacherManager = () => {
  const [teachers, setTeachers] = useState([]);
  const [projectsMap, setProjectsMap] = useState({}); // teacherId -> project name
  const [classTeacherMap, setClassTeacherMap] = useState({}); // teacherId -> class name

  const [form, setForm] = useState({
    f_name: "",
    l_name: "",
    email: "",
    pass: "",
    role: "teacher",
  });

  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false); // show/hide password toggle

  const baseURL = "http://localhost:8080";

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      const res = await axios.get(`${baseURL}/user/role/teacher`);
      const teacherList = res.data;
      setTeachers(teacherList);
      fetchProjectsForTeachers(teacherList);
      fetchClassTeacherStatus(teacherList); // NEW
    } catch (err) {
      setError("Failed to load teachers");
    }
  };

  const fetchProjectsForTeachers = async (teacherList) => {
    const projectData = {};
    for (let teacher of teacherList) {
      try {
        const res = await axios.get(
          `${baseURL}/project/supervisor/${teacher.user_id}`
        );
        if (res.data) {
          projectData[teacher.user_id] = res.data.proj_name;
        } else {
          projectData[teacher.user_id] = "None";
        }
      } catch (err) {
        projectData[teacher.user_id] = "Error";
      }
    }
    setProjectsMap(projectData);
  };

  const fetchClassTeacherStatus = async (teacherList) => {
    const classData = {};
    for (let teacher of teacherList) {
      try {
        const res = await axios.get(
          `${baseURL}/classes/teacher/${teacher.user_id}`
        );
        if (res.data) {
          classData[teacher.user_id] = res.data.std + " " + res.data.division;
        } else {
          classData[teacher.user_id] = "None";
        }
      } catch (err) {
        classData[teacher.user_id] = "Error";
      }
    }
    setClassTeacherMap(classData);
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
      setSuccess("Teacher added successfully");
      setError("");
      setForm({
        f_name: "",
        l_name: "",
        email: "",
        pass: "",
        role: "teacher",
      });
      fetchTeachers();
    } catch (err) {
      setError(err.response?.data || "Failed to add teacher");
      setSuccess("");
    }
  };

  const handleEdit = (teacher) => {
    setEditId(teacher.user_id);
    setForm({
      f_name: teacher.f_name,
      l_name: teacher.l_name,
      email: teacher.email,
      pass: teacher.pass,
      role: "teacher",
    });
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`${baseURL}/user/update/${editId}`, form);
      setSuccess("Teacher updated successfully");
      setError("");
      setEditId(null);
      setForm({
        f_name: "",
        l_name: "",
        email: "",
        pass: "",
        role: "teacher",
      });
      fetchTeachers();
    } catch (err) {
      setError(err.response?.data || "Failed to update teacher");
      setSuccess("");
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this teacher?"
    );
    if (!confirmed) return;

    try {
      await axios.delete(`${baseURL}/user/delete/${id}`);
      setSuccess("Teacher deleted successfully");
      fetchTeachers();
    } catch (err) {
      setError("Failed to delete teacher");
      setSuccess("");
    }
  };

  const handleCancel = () => {
    setEditId(null);
    setForm({
      f_name: "",
      l_name: "",
      email: "",
      pass: "",
      role: "teacher",
    });
    setError("");
    setSuccess("");
  };

  return (
    <div className={styles.teacherManager}>
      <h2>Teacher Management</h2>
      <p>List, create, update, or delete teacher records here.</p>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      {/* Add / Edit Teacher Form */}
      <div className={styles.form}>
        <input
          type="text"
          name="f_name"
          placeholder="Teacher First Name"
          value={form.f_name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="l_name"
          placeholder="Teacher Last Name"
          value={form.l_name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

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
          <button onClick={handleUpdate}>Update Teacher</button>
          <button onClick={handleCancel} className={styles.cancelBtn}>
            Cancel
          </button>
        </>
      ) : (
        <button onClick={handleAdd}>Add Teacher</button>
      )}

      {/* Teacher Table */}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Supervising Project</th>
            <th>Class Teacher Of</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map((t) => (
            <tr key={t.user_id}>
              <td>
                Prof. {t.f_name} {t.l_name}
              </td>
              <td>{t.email}</td>
              <td>{projectsMap[t.user_id] || "Loading..."}</td>
              <td>{classTeacherMap[t.user_id] || "Loading..."}</td>
              <td>
                <button
                  onClick={() => handleEdit(t)}
                  style={{ backgroundColor: "#0056b3" }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(t.user_id)}
                  style={{ marginLeft: "8px" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {teachers.length === 0 && (
            <tr>
              <td colSpan="4">No teachers found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TeacherManager;
