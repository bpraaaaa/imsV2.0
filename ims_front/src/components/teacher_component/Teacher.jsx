import styles from "./Teacher.module.css";

import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useUser } from '../UserContext';

import Navbar from "../navbar_component/Navbar";
import Sidebar from "../sidebar_component/Sidebar";
import Footer from "../footer_component/Footer";

const Teacher = () => {
  const navigate = useNavigate(); //function to navigate

  const { logged } = useUser(); //user details and logged flag from userContext
  // console.log("on teacher page", userData)
  
    useEffect(() => {
        if(!logged){
          navigate("/")
        }
      }, []);

  return (
    <>
      <div className={styles.page}>
        <Navbar />

        <div className={styles.body}>
          <Sidebar role="teacher" />

          <main className={styles.content}>
            <Outlet /> {/* renders routed pages */}
          </main>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Teacher;
