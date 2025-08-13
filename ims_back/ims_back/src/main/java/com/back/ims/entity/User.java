package com.back.ims.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import lombok.Data;

@Data
@Entity
@Table(name = "user")
public class User {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int user_id;

	@Column(length = 10)
	private String f_name;

	@Column(length = 10, nullable = false)
	private String l_name;

	@Column(length = 20, nullable = false, unique = true)
	private String email;

	@Column(length = 15, nullable = false)
	private String pass;

	@Column(length = 7, nullable = false)
	private String role;

	////////////////////// Project -> User ////////////////////////////

//	@OneToOne(mappedBy = "proj_supervisor") //proj_supervisor is the field name in Project class // inverse side //for bidirectional
//	private Project supervising_project;

	////////////////////// Project -> User ////////////////////////////

	////////////////////// Attendance -> User ////////////////////////////

//	@OneToOne(mappedBy = "stud_in_att") //stud_in_att is the field name in Attendance class // inverse side //for bidirectional
//	private Attendance stud_att;

	////////////////////// Attendance -> User ////////////////////////////

	////////////////////// Classes -> User ////////////////////////////

//	@OneToOne(mappedBy = "class_teacher") //class_teacher is the field name in Classes class // inverse side //for bidirectional
//	private Classes teacher_toClass;

	////////////////////// Classes -> User ////////////////////////////

}
