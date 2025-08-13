  import React, { useState, useEffect } from "react";
import axios from "axios";
import { useUser } from "../../UserContext";
import styles from "./AttendanceManager.module.css";

const baseURL = "http://localhost:8080";

export default function AttendanceManager() {
  const { userData } = useUser();
  const [project, setProject] = useState({});
  const [students, setStudents] = useState([]);
  const [attendanceData, setAttendanceData] = useState({});
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [message, setMessage] = useState("");
  const [editingRow, setEditingRow] = useState(null);
  const [editValues, setEditValues] = useState({});

  const fetchProjectAndStudents = async () => {
    try {
      const res = await axios.get(
        `${baseURL}/project/supervisor/${userData.user_id}`
      );
      setProject(res.data);
      setStudents(res.data.members || []);
      setMessage("");
    } catch (err) {
      console.error(err);
      setMessage("Error fetching project or students.");
    }
  };

  const fetchAttendanceRecords = async () => {
    if (!project.proj_id) return;
    try {
      const res = await axios.get(
        `${baseURL}/attendance/project/${project.proj_id}`
      );
      setAttendanceRecords(res.data);
    } catch (err) {
      console.error("Error fetching attendance records:", err);
    }
  };

  const handleSubmitAttendance = async () => {
    // submit logic here
  };

  const handleUpdate = async (record) => {
    // update logic here
  };

  const handleDelete = async (attId) => {
    // delete logic here
  };

  useEffect(() => {
    fetchProjectAndStudents();
  }, []);

  useEffect(() => {
    fetchAttendanceRecords();
  }, [project]);

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Attendance Manager</h2>
      {message && <p>{message}</p>}

      {/* Students Attendance Input */}
      {students.length > 0 && (
        <>
          <h3 className={styles.heading}>Mark Attendance</h3>
          <div className={styles.form}>
            {students.map((student) => (
              <label key={student.user_id}>
                {student.f_name} {student.l_name}:
                <select
                  value={attendanceData[student.user_id] || ""}
                  onChange={(e) =>
                    setAttendanceData({
                      ...attendanceData,
                      [student.user_id]: e.target.value,
                    })
                  }
                >
                  <option value="">--Select--</option>
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Leave">Leave</option>
                </select>
              </label>
            ))}
          </div>
          <button onClick={handleSubmitAttendance}>Submit Attendance</button>
        </>
      )}

      {/* Attendance Records Table */}
      {attendanceRecords.length > 0 && (
        <>
          <h3 className={styles.heading}>Attendance Records</h3>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Student</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {attendanceRecords.map((record, idx) => (
                <tr key={record.att_id}>
                  <td>
                    {record.student.f_name} {record.student.l_name}
                  </td>
                  <td>
                    {editingRow === idx ? (
                      <select
                        value={editValues.att_status || record.att_status}
                        onChange={(e) =>
                          setEditValues({
                            ...editValues,
                            att_status: e.target.value,
                          })
                        }
                      >
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                        <option value="Leave">Leave</option>
                      </select>
                    ) : (
                      record.att_status
                    )}
                  </td>
                  <td>
                    {editingRow === idx ? (
                      <>
                        <button onClick={() => handleUpdate(record)}>
                          Save
                        </button>
                        <button
                          className={styles.cancelBtn}
                          onClick={() => setEditingRow(null)}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className={styles.secondaryBtn}
                          onClick={() => setEditingRow(idx)}
                        >
                          Edit
                        </button>
                        <button
                          className={styles.dangerBtn}
                          onClick={() => handleDelete(record.att_id)}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
