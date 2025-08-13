import styles from "./Sidebar.module.css";

// import React, { useEffect } from "react";
import { useUser } from "../UserContext";
import { Link, useNavigate } from "react-router-dom";

const Sidebar = ({ role }) => {
  const navigate = useNavigate(); //function to navigate

  const { setLogged } = useUser(); //user details and logged flag from userContext

  // useEffect(() => {
  //   if (!logged) {
  //     navigate("/");
  //   }
  // }, []);

  const commonLinks = [
    { label: "Dashboard", href: "dash" },
    { label: "Profile", href: "profile" },
  ];

  const roleLinks = {
    student: [
      { label: "My Projects", href: "myproject" },
      { label: "My Attendance", href: "myattend" },
      // { label: "My Grades", href: "grades" },
    ],
    teacher: [
      { label: "Manage Classes", href: "classes" },
      { label: "Projects", href: "projects" },
      { label: "Student Management", href: "students" },
      { label: "Manage Attendance", href: "attend" },
    ],
    admin: [
      { label: "Teacher Management", href: "teachers" },
      { label: "Manage Classes", href: "classes" },
      { label: "Projects", href: "projects" },
      { label: "Student Management", href: "students" },
      { label: "Manage Attendance", href: "attend" },
    ],
  };

  return (
    <aside className={styles.sidebar}>
      <ul>
        {commonLinks.map((link, index) => (
          <li key={index}>
            <Link to={link.href}>{link.label}</Link>
          </li>
        ))}
        <hr />
        {roleLinks[role]?.map((link, index) => (
          <li key={index}>
            <Link to={link.href}>{link.label}</Link>
          </li>
        ))}
        <hr />
        <li>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              // setUserData(null);
              // Clear stored token if any
              localStorage.removeItem("token");
              sessionStorage.removeItem("token");
              setLogged(false);
              navigate("/");
            }}
          >
            Log Out
          </a>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
