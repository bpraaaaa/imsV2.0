import styles from "./ClassManager.module.css";
import React, { useState, useEffect } from "react";
import { useUser } from "../../UserContext";
import axios from "axios";

const ClassManager = () => {
  const { userData } = useUser();

  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [studentsByClass, setStudentsByClass] = useState({}); // stores students per classId
  const [expandedClass, setExpandedClass] = useState(null); // which class is open

  const [newClass, setNewClass] = useState({
    std: "",
    division: "",
    teacher: null,
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const baseURL = "http://localhost:8080";

  useEffect(() => {
    fetchClasses();
    fetchTeachers();
  }, []);

  const fetchClasses = async () => {
    try {
      const res = await axios.get(`${baseURL}/classes/all`);
      setClasses(res.data);
    } catch (err) {
      setError("Failed to load classes");
    }
  };

  const fetchTeachers = async () => {
    try {
      const res = await axios.get(`${baseURL}/user/role/teacher`);
      setTeachers(res.data);
    } catch (err) {
      setError("Failed to load teachers");
    }
  };

  const fetchStudentsForClass = async (classId) => {
    try {
      const res = await axios.get(`${baseURL}/classes/students/${classId}`);
      setStudentsByClass((prev) => ({ ...prev, [classId]: res.data }));
    } catch (err) {
      setError("Failed to load students for this class");
    }
  };

  const handleToggleStudents = (classId) => {
    if (expandedClass === classId) {
      // close the dropdown
      setExpandedClass(null);
    } else {
      setExpandedClass(classId);
      if (!studentsByClass[classId]) {
        fetchStudentsForClass(classId);
      }
    }
  };

  const handleChange = (e) => {
    setNewClass({ ...newClass, [e.target.name]: e.target.value });
  };

  const handleAdd = async () => {
    const { std, division, teacher } = newClass;
    if (!std || !division || !teacher) {
      setError("All fields are required");
      return;
    }

    if (!/^\d+$/.test(std)) {
      setError("Standard must be a valid number");
      return;
    }

    if (!/^[A-Za-z]$/.test(division)) {
      setError("Division must be a single letter (A-Z)");
      return;
    }

    try {
      console.log({ std, division, teacher })
      await axios.post(`${baseURL}/classes/add`, { std, division, teacher });
      setSuccess("Class added successfully");
      setError("");
      setNewClass({ std: "", division: "", teacher: "" });
      fetchClasses();
    } catch (err) {
      setError(err.response?.data || "Failed to add class");
      setSuccess("");
    }
  };

  // const handleDelete = async (id) => {
  //   if (!window.confirm("Are you sure you want to delete this class?")) return;

  //   try {
  //     await axios.delete(`${baseURL}/classes/delete/${id}`);
  //     setSuccess("Class deleted successfully");
  //     fetchClasses();
  //   } catch (err) {
  //     setError("Failed to delete class");
  //     setSuccess("");
  //   }
  // };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Class Management</h2>
      <p className={styles.description}>
        List, create, or update class records here.
      </p>

      {/* Class Form */}
      <div className={styles.form}>
        <input
          name="std"
          placeholder="Class Standard"
          value={newClass.std}
          onChange={handleChange}
        />
        <input
          name="division"
          placeholder="Class Division"
          value={newClass.division}
          onChange={handleChange}
        />
        <select
  name="teacher"
  value={newClass.teacher ? newClass.teacher.user_id : ""}
  onChange={(e) => {
    const selectedTeacher = teachers.find(
      (t) => t.user_id === parseInt(e.target.value)
    );
    setNewClass({ ...newClass, teacher: selectedTeacher || null });
  }}
>
          <option value="">Select Teacher</option>
          {teachers.map((t) => (
            <option key={t.user_id} value={t.user_id}>
              Prof. {t.f_name} {t.l_name}
            </option>
          ))}
        </select>
        <button onClick={handleAdd}>Add Class</button>
      </div>

      {/* Classes List */}
      <ul className={styles.list}>
        {classes.map((c) => (
          <li key={c.class_id}>
            <div className={styles.classRow}>
              <strong>
                {c.std} {c.division}
              </strong>{" "}
              Teacher: Prof. {c.teacher?.f_name} {c.teacher?.l_name}
              <div>
                <button onClick={() => handleToggleStudents(c.class_id)}>
                  {expandedClass === c.class_id
                    ? "Hide Students"
                    : "Show Students"}
                </button>
                {/* <button onClick={() => handleDelete(c.class_id)}>Delete</button> */}
              </div>
            </div>

            {/* Students List */}
            {expandedClass === c.class_id && studentsByClass[c.class_id] && (
              <ul className={styles.studentList}>
                {studentsByClass[c.class_id].length > 0 ? (
                  studentsByClass[c.class_id].map((s) => (
                    <li key={s.user_id}>
                      {s.f_name} {s.l_name} ({s.email})
                    </li>
                  ))
                ) : (
                  <li>No students in this class</li>
                )}
              </ul>
            )}
          </li>
        ))}
      </ul>

      {/* Feedback */}
      {error && <p className={styles.error}>{error}</p>}
      {success && <p className={styles.success}>{success}</p>}
    </div>
  );
};

export default ClassManager;
