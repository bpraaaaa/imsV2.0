package com.back.ims.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.back.ims.entity.Classes;
import com.back.ims.entity.Project;
import com.back.ims.entity.User;
import com.back.ims.serviceInterface.ProjectServiceInterface;

@RestController
@RequestMapping("/project")
@CrossOrigin(origins = "*")
public class ProjectController {

	@Autowired
	ProjectServiceInterface projService;

	////////////// get///////////////////

	@GetMapping("/all")
	public List<Project> getAllProjects() {
		return projService.getAllProjects();
	}// http://localhost:8080/project/all

	@GetMapping("/id/{id}")
	public Optional<Project> getProjectsById(@PathVariable int id) {
		return projService.getProjectsById(id);
	}// http://localhost:8080/project/id/1

	@GetMapping("/supervisor/{id}")
	public Optional<Project> getProjectBySupervisorId(@PathVariable int id) {
		return projService.getProjectBySupervisorId(id);
	}// http://localhost:8080/project/supervisor/2

	@GetMapping("/member/{id}")
	public List<Project> getProjectsByMemberId(@PathVariable int id) {
		return projService.getProjectsByMemberId(id);
	}// http://localhost:8080/project/member/5

	@GetMapping("/members/{proj_id}")
	public List<User> getMembersById(@PathVariable int proj_id) {
		return projService.getMembersById(proj_id);
	}// http://localhost:8080/project/members/2

	////////////////////////////// post ////////////////////////////

	@PostMapping("/add")
	public ResponseEntity<?> addProject(@RequestBody Project sentProject) {
		try {
			Project addedProject = projService.addProject(sentProject);
			return new ResponseEntity<>(addedProject, HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_ACCEPTABLE);
		}
	}// http://localhost:8080/project/add
		// { "proj_name": "testproj", "proj_status":"planned", "supervisor":
		// {"user_id":16,"f_name":"testf1","l_name":"testl1","email":"test1@g.com","pass":"test1pass","role":"teacher"}}
//	@PostMapping("/add/{id}")
//	public ResponseEntity<?> addProject(@PathVariable int userId, @RequestBody Project sentProj) {
//		System.out.println("test1");
//		try {
//			Project addedProject = projService.addProject(userId, sentProj);
//			return new ResponseEntity<>(addedProject, HttpStatus.OK);
//		} catch (Exception e) {
//			return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_ACCEPTABLE);
//		}
//	}// http://localhost:8080/project/add/
//		// { "proj_name": "testproj", "proj_status":"planned", "supervisor" : null}

	////////////////////////////// put ////////////////////////////

	@PutMapping("/update/{proj_id}")
	public ResponseEntity<?> updateProject(@PathVariable int proj_id, @RequestBody Project sentProj) {
		try {
			return new ResponseEntity<>(projService.updateProject(proj_id, sentProj), HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}// http://localhost:8080/project/update/2

}
