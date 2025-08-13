package com.back.ims.serviceImplementation;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.back.ims.entity.User;
import com.back.ims.repositoryInterface.UserRepoInterface;
import com.back.ims.serviceInterface.LoginServiceInterface;

@Service
public class LoginServiceImplementation implements LoginServiceInterface {
	
	@Autowired
	UserRepoInterface userRepo;

	@Override
	public Optional<User> validateUserByEmail(User sentUser) {
		 Optional<User> foundUser = userRepo.getUserByEmail(sentUser.getEmail());
		 
		 if ( foundUser.isPresent() && foundUser.get().getPass().equals(sentUser.getPass()) ) {
			 return foundUser;
		}
		 else {
			 return null;
		 }
	}

}
