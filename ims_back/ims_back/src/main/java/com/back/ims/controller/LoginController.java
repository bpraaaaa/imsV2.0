package com.back.ims.controller;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.back.ims.entity.User;
import com.back.ims.serviceInterface.LoginServiceInterface;

@RestController
@RequestMapping("/login")
@CrossOrigin(origins = "*")
public class LoginController {

	@Autowired
	LoginServiceInterface loginService;
	
	@PostMapping()
	public ResponseEntity<?> validateUserByEmail(@RequestBody User sentUser) {
		
		Optional<User> foundUser = loginService.validateUserByEmail(sentUser);
		
		if( foundUser != null ) {
			return new ResponseEntity<>(foundUser, HttpStatus.OK);
		}
		else {
			return new ResponseEntity<>("Wrong Credentials", HttpStatus.UNAUTHORIZED);
		}
	}// http://localhost:8080/login {"email":"admin@gmail.com","pass":"adminpasss"}

}
