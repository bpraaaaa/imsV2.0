import React, { useEffect, useState } from "react";
import axios from "axios";
import { useUser } from "../../UserContext";
import styles from "./ProjectManager.module.css";

const ProjectManager = () => {
  const { userData } = useUser();

  const [teachers, setTeachers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [projectMembers, setProjectMembers] = useState({});
  const [expandedProjectId, setExpandedProjectId] = useState(null);

  const [newProject, setNewProject] = useState({
    proj_name: "",
    proj_status: "",
    supervisorId: "",
  });

  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const baseURL = "http://localhost:8080";

  useEffect(() => {
    fetchProjects();
    fetchTeachers();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await axios.get(`${baseURL}/project/all`);
      setProjects(res.data);
    } catch {
      setError("Failed to load projects");
    }
  };

  const fetchTeachers = async () => {
    try {
      const res = await axios.get(`${baseURL}/user/role/teacher`);
      setTeachers(res.data);
    } catch {
      setError("Failed to load teachers");
    }
  };

  const fetchMembers = async (projId) => {
    try {
      const res = await axios.get(`${baseURL}/project/members/${projId}`);
      setProjectMembers((prev) => ({
        ...prev,
        [projId]: res.data,
      }));
    } catch {
      setError(`Failed to load members for project ${projId}`);
    }
  };

  const toggleMembers = (projId) => {
    if (expandedProjectId === projId) {
      setExpandedProjectId(null); // collapse
    } else {
      setExpandedProjectId(projId);
      if (!projectMembers[projId]) {
        fetchMembers(projId);
      }
    }
  };

  const handleChange = (e) => {
    setNewProject({ ...newProject, [e.target.name]: e.target.value });
  };

  const handleAdd = async () => {
    if (
      !newProject.proj_name ||
      !newProject.proj_status ||
      !newProject.supervisorId
    ) {
      setError("All fields are required");
      return;
    }

    const payload = {
      proj_name: newProject.proj_name,
      proj_status: newProject.proj_status,
      supervisor: { user_id: newProject.supervisorId }, // ✅ minimal object
    };

    try {
      await axios.post(`${baseURL}/project/add`, payload);
      fetchProjects(); // refresh project list
      setNewProject({ proj_name: "", proj_status: "", supervisorId: "" });
      setError("");
      setSuccess("✅ Project added successfully");
    } catch (err) {
      console.error(err);
      setError("Failed to add project");
    }
  };

  const handleEdit = (project) => {
    setEditId(project.proj_id);
    setNewProject({
      proj_name: project.proj_name,
      proj_status: project.proj_status,
      supervisorId: project.supervisor.user_id,
    });
  };

  const handleUpdate = async () => {
  try {
    // Ensure supervisorId is converted to number
    const payload = {
      proj_name: newProject.proj_name,
      proj_status: newProject.proj_status,
      supervisor: { user_id: Number(newProject.supervisorId) }, // ✅ ensure it's int
    };

    const res = await axios.put(
      `${baseURL}/project/update/${editId}`, // ✅ editId already integer
      payload
    );

    // Replace updated project in state
    setProjects((prev) =>
      prev.map((p) => (p.proj_id === editId ? res.data : p))
    );

    setSuccess("✅ Project updated successfully");
    setError("");
    setNewProject({ proj_name: "", proj_status: "", supervisorId: "" });
    setEditId(null);
  } catch (err) {
    console.error(err.response?.data || err.message);
    setError("Failed to update project");
    setSuccess("");
  }
};


  const handleCancel = () => {
    setNewProject({
      proj_name: "",
      proj_status: "",
      supervisorId: "",
    });
    setEditId(null);
    setError("");
    setSuccess("");
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>📂 Project Management</h2>
      <p className={styles.description}>
        List, create, or update projects here.
      </p>

      {error && <p className={styles.error}>{error}</p>}
      {success && <p className={styles.success}>{success}</p>}

      {/* Form */}
      <div className={styles.form}>
        <label>
          Project Name
          <input
            name="proj_name"
            placeholder="Enter project name"
            value={newProject.proj_name}
            onChange={handleChange}
          />
        </label>

        <label>
          Status
          <select
            name="proj_status"
            value={newProject.proj_status}
            onChange={handleChange}
          >
            <option value="">-- Select Status --</option>
            <option value="planned">Planned</option>
            <option value="started">Started</option>
            <option value="ended">Ended</option>
          </select>
        </label>

        <label>
          Supervisor
          <select
            value={newProject.supervisorId}
            onChange={(e) =>
              setNewProject({ ...newProject, supervisorId: e.target.value })
            }
          >
            <option value="">Select Supervisor</option>
            {teachers.map((teacher) => (
              <option key={teacher.user_id} value={teacher.user_id}>
                Prof. {teacher.f_name} {teacher.l_name}
              </option>
            ))}
          </select>
        </label>

        <div className={styles.buttonGroup}>
          {editId ? (
            <>
              <button className={styles.updateBtn} onClick={handleUpdate}>
                Update
              </button>
              <button className={styles.cancelBtn} onClick={handleCancel}>
                Cancel
              </button>
            </>
          ) : (
            <button className={styles.addBtn} onClick={handleAdd}>
              Add Project
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            {/* <th>Status</th> */}
            <th>Supervisor</th>
            <th colSpan="2" style={{ textAlign: "center" }}>
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {projects.length > 0 ? (
            Object.entries(
              projects.reduce((acc, proj) => {
                if (!acc[proj.proj_status]) acc[proj.proj_status] = [];
                acc[proj.proj_status].push(proj);
                return acc;
              }, {})
            )
              .sort(([statusA], [statusB]) => statusA.localeCompare(statusB))
              .map(([status, projList]) => (
                <React.Fragment key={status}>
                  {/* Status Header Row */}
                  <tr className={styles.statusRow}>
                    <td colSpan="4">
                      <strong>{status.toUpperCase()}</strong>
                    </td>
                  </tr>

                  {/* Projects for this status */}
                  {projList.map((p) => (
                    <React.Fragment key={p.proj_id}>
                      <tr>
                        <td>{p.proj_name}</td>
                        <td>
                          Prof. {p.supervisor.f_name} {p.supervisor.l_name}
                        </td>
                        <td style={{ textAlign: "center" }}>
                          <button
                            className={styles.showBtn}
                            onClick={() => toggleMembers(p.proj_id)}
                          >
                            {expandedProjectId === p.proj_id
                              ? "Hide Members"
                              : "Show Members"}
                          </button>
                        </td>
                        <td style={{ textAlign: "center" }}>
                          <button
                            className={styles.editBtn}
                            onClick={() => handleEdit(p)}
                          >
                            Edit
                          </button>
                        </td>
                      </tr>

                      {/* Members Row */}
                      {expandedProjectId === p.proj_id && (
                        <tr>
                          <td colSpan="5" className={styles.membersCell}>
                            {projectMembers[p.proj_id] ? (
                              projectMembers[p.proj_id].length > 0 ? (
                                <ul className={styles.membersList}>
                                  {projectMembers[p.proj_id].map((m) => (
                                    <li key={m.user_id}>
                                      {m.f_name} {m.l_name}
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                <p>No members found.</p>
                              )
                            ) : (
                              <p>Loading members...</p>
                            )}
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </React.Fragment>
              ))
          ) : (
            <tr>
              <td colSpan="5" className={styles.empty}>
                No projects available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProjectManager;
