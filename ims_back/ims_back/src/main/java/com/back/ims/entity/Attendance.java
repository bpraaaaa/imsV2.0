package com.back.ims.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import lombok.Data;

@Data
@Entity
@Table(name = "attendance") // ,
//		uniqueConstraints = { 
//				@UniqueConstraint( columnNames = { "stud_in_att", "proj_in_att" } ) 
//			}
//	)
public class Attendance {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int att_id;

	@Column(length = 7, nullable = false)
	private String att_status;

	////////////////////// Attendance -> User ////////////////////////////

//	@OneToOne
//	@JoinColumn(name = "stud_in_att", referencedColumnName = "user_id", nullable = false) //owning side
//	private User stud_in_att;

	@ManyToOne
	@JoinColumn(name = "student")
	private User student;

	////////////////////// Attendance -> User ////////////////////////////

	////////////////////// Attendance -> Project ////////////////////////////

//	@OneToOne
//	@JoinColumn(name = "proj_in_att", referencedColumnName = "proj_id", nullable = false) //owning side
//	private Project proj_in_att;

	@ManyToOne
	@JoinColumn(name = "project")
	private Project project;

	////////////////////// Attendance -> Project ////////////////////////////

	////////////////////// AttendanceRequest -> Attendance
	////////////////////// ////////////////////////////

//	@OneToOne(mappedBy = "att_record") //att_record is the field name in Attendance class // inverse side //for bidirectional
//	private AttendanceRequest att_req;

	////////////////////// AttendanceRequest -> Attendance
	////////////////////// ////////////////////////////

}
