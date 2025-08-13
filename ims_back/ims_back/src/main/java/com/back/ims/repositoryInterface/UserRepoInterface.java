package com.back.ims.repositoryInterface;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.back.ims.entity.User;

@Repository
public interface UserRepoInterface extends JpaRepository<User, Integer> {

	Optional<User> getUserByEmail(String email);

	List<User> getUserByRole(String role);

}
