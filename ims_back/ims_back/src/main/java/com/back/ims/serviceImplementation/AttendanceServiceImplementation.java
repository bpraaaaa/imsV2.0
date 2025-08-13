package com.back.ims.serviceImplementation;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import com.back.ims.entity.Attendance;
import com.back.ims.entity.Project;
import com.back.ims.entity.User;
import com.back.ims.repositoryInterface.AttendanceRepoInterface;
import com.back.ims.repositoryInterface.ProjectRepoInterface;
import com.back.ims.repositoryInterface.UserRepoInterface;
import com.back.ims.serviceInterface.AttendanceServiceInterface;

@Service
public class AttendanceServiceImplementation implements AttendanceServiceInterface{
	
	@Autowired
	AttendanceRepoInterface attRepo;
	@Autowired
	ProjectRepoInterface projRepo;
	@Autowired
	UserRepoInterface userRepo;

	////////////// get///////////////////

	@Override
	public List<Attendance> getAllAttendance() {
		return attRepo.findAll();
	}
	
	@Override
	public Optional<Attendance> getAttendanceById(int id) {
		return attRepo.findById(id);
	}
	
	@Override
	public List<Attendance> getAttendaceByProjectId(int id) {
		Optional<Project> foundProj = projRepo.findById(id);
		
		if(foundProj.isPresent()) {
			return attRepo.findByProject(foundProj);
		}
		else {return null;}
	}
	
	@Override
	public List<Attendance> getAttendaceByStudentId(int id) {

		Optional<User> foundUser = userRepo.findById(id);
		
		if(foundUser.isPresent()) {
			return attRepo.findByStudent(foundUser);
		}
		else {return null;}
	}

	

}
