package com.back.ims.serviceInterface;

import java.util.List;
import java.util.Optional;

import com.back.ims.entity.User;

public interface UserServiceInterface {

	List<User> getAllUsers();

	Optional<User> getUserById(int id);

	List<User> getUserByRole(String role);

	////////////// Post///////////////////

	User addUser(User sentUser);

	////////////// Put///////////////////

	User updateUser(int id, User sentUser);

	////////////// delete///////////////////

	void deleteUser(int id);
}
