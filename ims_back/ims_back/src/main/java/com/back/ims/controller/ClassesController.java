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
import com.back.ims.serviceInterface.ClassesServiceInterface;

@RestController
@RequestMapping("/classes")
@CrossOrigin(origins = "*")
public class ClassesController {

	@Autowired
	ClassesServiceInterface classesService;

	////////////// get///////////////////

	@GetMapping("/all")
	public List<Classes> getAllClasses() {
		return classesService.getAllClasses();
	}// http://localhost:8080/classes/all

	@GetMapping("/id/{id}")
	public Optional<Classes> getClassesById(@PathVariable int id) {
		return classesService.getClassesById(id);
	}// http://localhost:8080/classes/id/1

	@GetMapping("/teacher/{user_id}")
	public Optional<Classes> getClassesByTeacherId(@PathVariable int user_id) {
		return classesService.getClassesByTeacherId(user_id);
	}// http://localhost:8080/classes/teacher/2

	@GetMapping("/student/{user_id}")
	public Classes getClassesByStudentId(@PathVariable int user_id) {
		return classesService.getClassesByStudentId(user_id);
	}// http://localhost:8080/classes/student/5

	@GetMapping("/students/{class_id}")
	public List<User> getStudentsById(@PathVariable int class_id) {
		return classesService.getStudentsById(class_id);
	}// http://localhost:8080/classes/students/2

	////////////// post///////////////////

	@PostMapping("/add")
	public ResponseEntity<?> addClass(@RequestBody Classes sentClass) {
		try {
			Classes addedClass = classesService.addClass(sentClass);
			return new ResponseEntity<>(addedClass, HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_ACCEPTABLE);
		}
	}// http://localhost:8080/classes/add
		// { "std": "100", "division":"z", "teacher":
		// {"user_id":16,"f_name":"testf1","l_name":"testl1","email":"test1@g.com","pass":"test1pass","role":"teacher"}}

	////////////// put///////////////////

	@PutMapping("/update/{id}")
	public ResponseEntity<?> updateClass(@PathVariable int id, @RequestBody Classes sentClass) {
		try {
			return new ResponseEntity<>(classesService.updateClass(id, sentClass), HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}// http://localhost:8080/classes/update/4
		// {"class_id": 1, "std": 10, "division": "A", 
		// "teacher": { "user_id": 2, "f_name": "R", "l_name": "More","email": "rm@pes.com","pass": "mpass","role": "teacher"}}

}
