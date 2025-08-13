package com.back.ims.entity;

import java.util.List;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

import lombok.Data;

@Data
@Entity
@Table(name = "project")
public class Project {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int proj_id;

	@Column(length = 20, nullable = false, unique = true)
	private String proj_name;

	@Column(length = 10, nullable = false)
	private String proj_status;

	////////////////////// Project -> User ////////////////////////////

	@OneToOne
	@JoinColumn(name = "supervisor", referencedColumnName = "user_id", nullable = false) // owning side
	private User supervisor;

	/////////////////////////////////////////////////////
	/////////////////////////////////////////////////////

//	@OneToMany(mappedBy = "member_of_proj") //creates a fk field in users

	@ManyToMany
	@JoinTable(name = "proj_to_studs_join", 
		joinColumns = @JoinColumn(name = "owner_proj_id"), 
		inverseJoinColumns = @JoinColumn(name = "child_stud_id"))
	private List<User> members;

	////////////////////// Project -> User ////////////////////////////

	////////////////////// Attendance -> Project ////////////////////////////

	// @OneToOne(mappedBy = "proj_in_att") //proj_in_att is the field name in
	// Attendance class // inverse side
	// private Attendance proj_att;

	////////////////////// Attendance -> Project ////////////////////////////

}
