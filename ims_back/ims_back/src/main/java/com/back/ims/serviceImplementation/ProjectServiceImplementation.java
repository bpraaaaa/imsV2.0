package com.back.ims.serviceImplementation;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.back.ims.entity.Classes;
import com.back.ims.entity.Project;
import com.back.ims.entity.User;
import com.back.ims.repositoryInterface.ProjectRepoInterface;
import com.back.ims.repositoryInterface.UserRepoInterface;
import com.back.ims.serviceInterface.ProjectServiceInterface;

@Service
public class ProjectServiceImplementation implements ProjectServiceInterface {

	@Autowired
	ProjectRepoInterface projRepo;
	@Autowired
	UserRepoInterface userRepo;

	////////////// get///////////////////

	@Override
	public List<Project> getAllProjects() {
		return projRepo.findAll();
	}

	@Override
	public Optional<Project> getProjectsById(int id) {
		return projRepo.findById(id);
	}

	@Override
	public Optional<Project> getProjectBySupervisorId(int id) {
		return projRepo.findBySupervisor(userRepo.findById(id));
	}

	@Override
	public List<Project> getProjectsByMemberId(int id) {
		return projRepo.findProjectsByStudentId(id);
	}

	@Override
	public List<User> getMembersById(int proj_id) {
		Optional<Project> foundProj = projRepo.findById(proj_id);
		return foundProj.get().getMembers();
	}

	////////////// Post///////////////////

	@Override
	public Project addProject(Project sentProject) {
		return projRepo.save(sentProject);
	}

//	@Override
//	public Project addProject(int userId, Project sentProj) {
//		sentProj.setSupervisor(userRepo.getById(userId));
//		return projRepo.save(sentProj);
//	}


//////////////// Put///////////////////

	@Override
	public Project updateProject(int id, Project sentProj) {
		Project foundProj = projRepo.findById(id).orElseThrow();

		foundProj.setProj_name(sentProj.getProj_name());
		foundProj.setProj_status(sentProj.getProj_status());
		foundProj.setSupervisor(sentProj.getSupervisor());

		if (sentProj.getMembers() != null && sentProj.getMembers()!=null) {
			foundProj.setMembers(sentProj.getMembers());
		}
		return projRepo.save(foundProj);
	}

}
