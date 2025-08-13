import styles from "./Navbar.module.css";
import logo from "../../assets/logo.jpeg";

// import React, { useEffect } from "react";
// import { useNavigate } from "react-router-dom";
import { useUser } from "../UserContext";

const Navbar = () => {
  
  // const navigate = useNavigate(); //function to navigate

  const { userData } = useUser(); //user details and logged flag from userContext
  // console.log("on navbar page", userData, logged)

  // useEffect(() => {
  //   if (!logged) {
  //     navigate("/");
  //   }
  // }, []);


  return (
    <nav className={styles.navbar}>
      <div className={styles.left}>
        <img src={logo} alt="Logo" className={styles.logo} />
        <span className={styles.siteName}>PES</span>
      </div>
      <div className={styles.right}>
        <span className={styles.welcome}>
          Hello, {userData.role === "teacher" && "Prof."} {userData.l_name}
        </span>
      </div>
    </nav>
  );
};

export default Navbar;
