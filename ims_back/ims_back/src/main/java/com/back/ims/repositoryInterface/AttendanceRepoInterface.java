package com.back.ims.repositoryInterface;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.back.ims.entity.Attendance;
import com.back.ims.entity.Project;
import com.back.ims.entity.User;

@Repository
public interface AttendanceRepoInterface extends JpaRepository<Attendance, Integer> {
	
	//////////////get///////////////////
	
	List<Attendance> findByProject(Optional<Project> sentProj);
	
	List<Attendance> findByStudent(Optional<User> sentUser);
	
}
