package com.back.ims.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Data
@Entity
@Table(name = "attendance_request")
public class AttendanceRequest {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int req_id;

	@Column(length = 7, nullable = false)
	private String req_status;
	
	//////////////////////AttendanceRequest -> Attendance ////////////////////////////
	
	@OneToOne
	@JoinColumn(name = "attendance", referencedColumnName = "att_id", nullable = false) //owning side
	private Attendance attendance;

	//////////////////////AttendanceRequest -> Attendance ////////////////////////////
}
