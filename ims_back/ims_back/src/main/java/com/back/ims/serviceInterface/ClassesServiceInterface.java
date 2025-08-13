package com.back.ims.serviceInterface;

import java.util.List;
import java.util.Optional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.back.ims.entity.Classes;
import com.back.ims.entity.Project;
import com.back.ims.entity.User;

public interface ClassesServiceInterface {

	////////////// get///////////////////
	
	List<Classes> getAllClasses();
	
	Optional<Classes> getClassesById(int id);
	
	Optional<Classes> getClassesByTeacherId(int id);

	Classes getClassesByStudentId(int id);
	
	List<User> getStudentsById(int id);

	////////////// Post///////////////////
	
	Classes addClass(Classes sentClass);

	////////////// Put///////////////////

	Classes updateClass(int id, Classes sentClass);

}
