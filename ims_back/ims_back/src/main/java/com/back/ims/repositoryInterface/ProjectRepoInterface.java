package com.back.ims.repositoryInterface;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.back.ims.entity.Project;
import com.back.ims.entity.User;

@Repository
public interface ProjectRepoInterface extends JpaRepository<Project, Integer> {

	////////////// get///////////////////

	Optional<Project> findBySupervisor(Optional<User> optional);

	@Query("SELECT p FROM Project p JOIN p.members m WHERE m.user_id = :studentId")
	List<Project> findProjectsByStudentId(@Param("studentId") int studentId);

}
