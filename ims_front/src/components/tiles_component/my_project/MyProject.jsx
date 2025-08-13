import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styles from './MyProject.module.css';
import { useUser } from '../../UserContext';

const MyProject = () => {
  const { userData } = useUser();
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');

  const baseURL = "http://localhost:8080";

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get(`${baseURL}/project/member/${userData.user_id}`);

        if (!res.data || res.data.length === 0) {
          setError('No projects found for this student.');
          setProjects([]);
        } else {
          setProjects(res.data);
          setError('');
        }
      } catch (err) {
        console.error(err);
        setError('Failed to load project data.');
      }
    };

    fetchProjects();
  }, [userData.user_id]);

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>My Projects</h2>

      {error && <p className={styles.error}>{error}</p>}

      {projects.length > 0 ? (
        <div className={styles.projectList}>
          {projects.map((project) => (
            <div key={project.proj_id} className={styles.card}>
              <div className={styles.item}>
                <span className={styles.label}>Project ID:</span>
                <span>{project.proj_id}</span>
              </div>
              <div className={styles.item}>
                <span className={styles.label}>Name:</span>
                <span>{project.proj_name}</span>
              </div>
              <div className={styles.item}>
                <span className={styles.label}>Status:</span>
                <span>{project.proj_status}</span>
              </div>
              {project.supervisor && (
                <div className={styles.item}>
                  <span className={styles.label}>Supervisor:</span>
                  <span>
                    {project.supervisor.f_name} {project.supervisor.l_name}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        !error && <p>Loading project details...</p>
      )}
    </div>
  );
};

export default MyProject;
