package com.back.ims.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.back.ims.entity.User;
import com.back.ims.serviceInterface.UserServiceInterface;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "*")
public class UserController {

	@Autowired
	UserServiceInterface userService;

	////////////////////////////// get ////////////////////////////

	@GetMapping("/all")
	public List<User> getAllUsers() {
		return userService.getAllUsers();
	}// http://localhost:8080/user/all

	@GetMapping("/id/{id}")
	public Optional<User> getUserById(@PathVariable int id) {
		return userService.getUserById(id);
	}// http://localhost:8080/user/id/1

	@GetMapping("/role/{role}")
	public List<User> getUserByRole(@PathVariable String role) {
		return userService.getUserByRole(role);
	}// http://localhost:8080/user/role/student

	////////////////////////////// post ////////////////////////////

	@PostMapping("/add")
	public ResponseEntity<?> addUser(@RequestBody User sentUser) {

		try {
			User addedUser = userService.addUser(sentUser);
			return new ResponseEntity<>(addedUser, HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_ACCEPTABLE);
		}
	}// http://localhost:8080/user/add
		// {"f_name":"testf1","l_name":"testl1","email":"test1@g.com","pass":"test1pass","role":"teacher"}

	////////////////////////////// put ////////////////////////////

	@PutMapping("/update/{id}")
	public ResponseEntity<?> updateUser(@PathVariable int id, @RequestBody User sentUser) {
		try {
			return new ResponseEntity<>(userService.updateUser(id, sentUser), HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}// http://localhost:8080/user/update/11
		// {"f_name":"testf11","l_name":"testl11","email":"test11@g.com","pass":"test11pass","role":"teacher"}

	////////////////////////////// delete ////////////////////////////

	@DeleteMapping("/delete/{id}")
	public ResponseEntity<?> deleteUser(@PathVariable int id) {
		try {
			userService.deleteUser(id);
			return new ResponseEntity<>(HttpStatus.OK);
		} catch (Exception e) {
			return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}// http://localhost:8080/user/delete/11
}
