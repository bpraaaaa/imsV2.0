package com.back.ims.serviceInterface;

import java.util.List;
import java.util.Optional;

import org.springframework.web.bind.annotation.PathVariable;

import com.back.ims.entity.Attendance;
import com.back.ims.entity.Project;
import com.back.ims.entity.User;

public interface AttendanceServiceInterface {
	
	//////////////get///////////////////
	
	List<Attendance> getAllAttendance();
	
	Optional<Attendance> getAttendanceById(int id);
	
	List<Attendance> getAttendaceByProjectId(int id);
	
	List<Attendance> getAttendaceByStudentId(int id);

}
