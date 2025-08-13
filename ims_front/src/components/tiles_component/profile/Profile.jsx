import styles from "./Profile.module.css";

import React, { useEffect, useState } from "react";
import { useUser } from "../../UserContext";
import axios from "axios";

import {
  MdPerson,
  MdEmail,
  MdAssignmentInd,
  MdWork,
  MdSchool,
  MdClass,
} from "react-icons/md";

const Profile = () => {
  const { userData } = useUser(); //user details and logged flag from userContext

  const [supervisedProject, setSupervisedProject] = useState(null);
  const [loadingProject, setLoadingProject] = useState(false);

  const [studentProjects, setStudentProjects] = useState([]);
  const [loadingStudentProjects, setLoadingStudentProjects] = useState(false);

  const [classTeacherOf, setClassTeacherOf] = useState(null);
  const [loadingClassTeacher, setLoadingClassTeacher] = useState(false);

  const [studentClass, setStudentClass] = useState(null); // NEW
  const [loadingStudentClass, setLoadingStudentClass] = useState(false); // NEW

  const getRoleClass = (role) => {
    return styles.roleBadge + " " + styles[role];
  };

  const baseURL = "http://localhost:8080";

  useEffect(() => {
    if (!userData) return;

    if (userData.role === "teacher") {
      // Teacher's supervised project
      setLoadingProject(true);
      axios
        .get(`${baseURL}/project/supervisor/${userData.user_id}`)
        .then((res) => setSupervisedProject(res.data || null))
        .catch(() => setSupervisedProject(null))
        .finally(() => setLoadingProject(false));

      // Class teacher check
      setLoadingClassTeacher(true);
      axios
        .get(`${baseURL}/classes/teacher/${userData.user_id}`)
        .then((res) => setClassTeacherOf(res.data || null))
        .catch(() => setClassTeacherOf(null))
        .finally(() => setLoadingClassTeacher(false));
    }

    if (userData.role === "student") {
      // Student's projects
      setLoadingStudentProjects(true);
      axios
        .get(`${baseURL}/project/member/${userData.user_id}`)
        .then((res) => setStudentProjects(res.data || []))
        .catch(() => setStudentProjects([]))
        .finally(() => setLoadingStudentProjects(false));

      // Student's class info
      setLoadingStudentClass(true);
      axios
        .get(`${baseURL}/classes/student/${userData.user_id}`)
        .then((res) => setStudentClass(res.data || null))
        .catch(() => setStudentClass(null))
        .finally(() => setLoadingStudentClass(false));
    }
  }, [userData]);

  return (
    <div className={styles.altProfileWrapper}>
      <h2 className={styles.title}>My Profile</h2>

      <div className={styles.card}>
        <div className={styles.field}>
          <MdAssignmentInd className={styles.icon} />
          <span className={styles.label}>ID:</span>
          <span>{userData.user_id}</span>
        </div>

        <div className={styles.field}>
          <MdPerson className={styles.icon} />
          <span className={styles.label}>Name:</span>
          <span>
            {userData.f_name} {userData.l_name}
          </span>
        </div>

        <div className={styles.field}>
          <MdEmail className={styles.icon} />
          <span className={styles.label}>Email:</span>
          <span>{userData.email}</span>
        </div>

        <div className={styles.field}>
          <MdWork className={styles.icon} />
          <span className={styles.label}>Role:</span>
          <span className={getRoleClass(userData.role)}>{userData.role}</span>
          
        </div>

        {/* Teacher supervising project */}
        {userData.role === "teacher" && (
          <div className={styles.field}>
            <MdSchool className={styles.icon} />
            <span className={styles.label}>Supervising Project:</span>
            {loadingProject ? (
              <span>Loading...</span>
            ) : supervisedProject ? (
              <span>
                ID {supervisedProject.proj_id} : {supervisedProject.proj_name}
              </span>
            ) : (
              <span>None</span>
            )}
          </div>
        )}

        {/* Teacher class teacher info */}
        {userData.role === "teacher" && (
          <div className={styles.field}>
            <MdClass className={styles.icon} />
            <span className={styles.label}>Class Teacher Of:</span>
            {loadingClassTeacher ? (
              <span>Loading...</span>
            ) : classTeacherOf ? (
              <span>
                {classTeacherOf.std} | {classTeacherOf.division}
              </span>
            ) : (
              <span>None</span>
            )}
          </div>
        )}

        {/* Student project membership */}
        {userData.role === "student" && (
          <div className={styles.field}>
            <MdSchool className={styles.icon} />
            <span className={styles.label}>My Projects:</span>
            {loadingStudentProjects ? (
              <span>Loading...</span>
            ) : studentProjects.length > 0 ? (
              <span>
                {studentProjects.map((proj, index) => (
                  <span key={proj.proj_id}>
                    {proj.proj_name}
                    {index < studentProjects.length - 1 ? " | " : ""}
                  </span>
                ))}
              </span>
            ) : (
              <span>None</span>
            )}
          </div>
        )}

        {/* Student class info */}
        {userData.role === "student" && (
          <div className={styles.field}>
            <MdClass className={styles.icon} />
            <span className={styles.label}>My Class:</span>
            {loadingStudentClass ? (
              <span>Loading...</span>
            ) : studentClass ? (
              <span>
                {studentClass.std} | {studentClass.division}
              </span>
            ) : (
              <span>None</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
