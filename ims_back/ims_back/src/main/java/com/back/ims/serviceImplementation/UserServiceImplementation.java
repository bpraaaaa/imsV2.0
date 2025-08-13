package com.back.ims.serviceImplementation;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.back.ims.entity.User;
import com.back.ims.repositoryInterface.UserRepoInterface;
import com.back.ims.serviceInterface.UserServiceInterface;

import jakarta.persistence.EntityNotFoundException;

@Service
public class UserServiceImplementation implements UserServiceInterface {

	@Autowired
	UserRepoInterface userRepo;

	@Override
	public List<User> getAllUsers() {
		return userRepo.findAll();
	}

	@Override
	public Optional<User> getUserById(int id) {
		return userRepo.findById(id);
	}

	@Override
	public List<User> getUserByRole(String role) {
		return userRepo.getUserByRole(role);
	}

	//////////////// Post///////////////////

	@Override
	public User addUser(User sentUser) {
		return userRepo.save(sentUser);
	}

	//////////////// Put///////////////////

	@Override
	public User updateUser(int id, User sentUser) {
		User foundUser = userRepo.findById(id).orElseThrow();

		foundUser.setF_name(sentUser.getF_name());
		foundUser.setL_name(sentUser.getL_name());
		foundUser.setEmail(sentUser.getEmail());
		foundUser.setPass(sentUser.getPass());
		foundUser.setRole(sentUser.getRole());

		return userRepo.save(foundUser);
	}

	//////////////// delete///////////////////

	@Override
	public void deleteUser(int id) {
		if (userRepo.findById(id).isPresent()) {
			userRepo.deleteById(id);
		} else {
			throw new EntityNotFoundException();
		}
	}

}
