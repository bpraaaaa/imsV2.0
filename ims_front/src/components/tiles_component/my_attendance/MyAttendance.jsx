import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styles from './MyAttendance.module.css';
import { useUser } from '../../UserContext';

const MyAttendance = () => {
  const { userData } = useUser();
  const [records, setRecords] = useState([]);
  const [error, setError] = useState('');

  const baseURL = "http://localhost:8080";

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await axios.get(`${baseURL}/attendance/student/${userData.user_id}`);
        setRecords(res.data);
        setError('');
      } catch (err) {
        console.error(err);
        setError('Failed to load attendance data.');
      }
    };

    fetchAttendance();
  }, [userData.id]);

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>My Attendance</h2>
      <p className={styles.subheading}>Overview of your attendance records</p>

      {error && <p className={styles.error}>{error}</p>}

      {records.length > 0 ? (
        <table className={styles.table}>
          <thead>
            <tr>
              {/* <th>Date</th> */}
              <th>Status</th>
              {/* <th>Teacher</th> */}
              <th>Project</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record, index) => (
              <tr key={index}>
                {/* <td>{record.date}</td> */}
                <td className={styles[record.att_status.toLowerCase()]}>
                  {record.att_status}
                </td>
                {/* <td>{record.teacherName}</td> */}
                <td>{record.project.proj_name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No attendance records found.</p>
      )}
    </div>
  );
};

export default MyAttendance;
