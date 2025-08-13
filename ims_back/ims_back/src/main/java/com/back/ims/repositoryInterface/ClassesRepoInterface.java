package com.back.ims.repositoryInterface;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.back.ims.entity.Classes;
import com.back.ims.entity.Project;
import com.back.ims.entity.User;

@Repository
public interface ClassesRepoInterface extends JpaRepository<Classes, Integer> {

	////////////// get///////////////////
	
	Optional<Classes> getClassesByTeacher(Optional<User> sentUser);
	
	@Query("SELECT c FROM Classes c JOIN c.students s WHERE s.user_id = :studentId")
    Classes findClassesByStudentId(@Param("studentId") int studentId);

	

}
