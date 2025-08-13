package com.back.ims.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.back.ims.entity.Attendance;
import com.back.ims.entity.Project;
import com.back.ims.entity.User;
import com.back.ims.serviceInterface.AttendanceServiceInterface;

@RestController
@RequestMapping("/attendance")
@CrossOrigin(origins = "*")
public class AttendanceController {

	@Autowired
	AttendanceServiceInterface attService;

	////////////// get///////////////////

	@GetMapping("/all")
	public List<Attendance> getAllAttendance() {
		return attService.getAllAttendance();
	}// http://localhost:8080/attendance/all

	@GetMapping("/id/{id}")
	public Optional<Attendance> getAttendanceById(@PathVariable int id) {
		return attService.getAttendanceById(id);
	}// http://localhost:8080/attendance/1

	@GetMapping("/project/{id}")
	public List<Attendance> getAttendaceByProjectId(@PathVariable int id) {
		return attService.getAttendaceByProjectId(id);
	}// http://localhost:8080/attendance/project/1
	
	@GetMapping("/student/{id}")
	public List<Attendance> getAttendaceByStudentId(@PathVariable int id) {
		return attService.getAttendaceByStudentId(id);
	}// http://localhost:8080/attendance/student/6

}
