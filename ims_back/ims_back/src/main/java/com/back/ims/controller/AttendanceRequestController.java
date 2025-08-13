package com.back.ims.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.back.ims.entity.AttendanceRequest;
import com.back.ims.serviceInterface.AttendanceRequestServiceInterface;

@RestController
@RequestMapping("/attendancereq")
public class AttendanceRequestController {
	
	@Autowired
	AttendanceRequestServiceInterface attReqService;

	////////////// get///////////////////
	
	@GetMapping("/all")
	public List<AttendanceRequest> getAllAttReq() {
		return attReqService.getAllAttReq();
	}// http://localhost:8080/attendancereq/all
	
	@GetMapping("/id/{id}")
	public Optional<AttendanceRequest> getAttReqById(@PathVariable int id) {
		return attReqService.getAttReqById(id);
	}// http://localhost:8080/attendancereq/id/1
	
	@GetMapping("/attendance/{id}")
	public Optional<AttendanceRequest> getAttReqByAttId(@PathVariable int id) {
		return attReqService.getAttReqByAttId(id);
	}// http://localhost:8080/attendancereq/attendance/3
}
