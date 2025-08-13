package com.back.ims.serviceInterface;

import java.util.List;
import java.util.Optional;

import org.springframework.web.bind.annotation.PathVariable;

import com.back.ims.entity.Classes;
import com.back.ims.entity.Project;
import com.back.ims.entity.User;

public interface ProjectServiceInterface {

	////////////// get///////////////////

	List<Project> getAllProjects();
	
	Optional<Project> getProjectsById(int id);

	Optional<Project> getProjectBySupervisorId(int id);

	List<Project> getProjectsByMemberId(int id);
	
	List<User> getMembersById(int proj_id);

	////////////// Post///////////////////

	Project addProject(Project sentProject);
//	Project addProject(int userId, Project sentProj);

	////////////// Put///////////////////

	Project updateProject(int id, Project sentProj);


}
