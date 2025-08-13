package com.back.ims.serviceImplementation;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.back.ims.entity.Classes;
import com.back.ims.entity.User;
import com.back.ims.repositoryInterface.ClassesRepoInterface;
import com.back.ims.repositoryInterface.UserRepoInterface;
import com.back.ims.serviceInterface.ClassesServiceInterface;

@Service
public class ClassesServiceImplementation implements ClassesServiceInterface {

	@Autowired
	ClassesRepoInterface classesRepo;
	@Autowired
	UserRepoInterface userRepo;

	////////////// get///////////////////

	@Override
	public List<Classes> getAllClasses() {
		return classesRepo.findAll();
	}

	@Override
	public Optional<Classes> getClassesById(int id) {
		return classesRepo.findById(id);
	}

	@Override
	public Optional<Classes> getClassesByTeacherId(int id) {
		return classesRepo.getClassesByTeacher(userRepo.findById(id));
	}

	@Override
	public Classes getClassesByStudentId(int id) {
		return classesRepo.findClassesByStudentId(id);
	}

	@Override
	public List<User> getStudentsById(int id) {
		Optional<Classes> foundClass = classesRepo.findById(id);
		return foundClass.get().getStudents();
	}

	////////////// Post///////////////////

	@Override
	public Classes addClass(Classes sentClass) {
		return classesRepo.save(sentClass);
	}

	//////////////// Put///////////////////

	@Override
	public Classes updateClass(int id, Classes sentClass) {
		Classes foundClass = classesRepo.findById(id).orElseThrow();

		foundClass.setStd(sentClass.getStd());
		foundClass.setDivision(sentClass.getDivision());
		foundClass.setTeacher(sentClass.getTeacher());

			return classesRepo.save(foundClass);
	}

}
