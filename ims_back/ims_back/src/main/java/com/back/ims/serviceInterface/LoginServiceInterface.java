package com.back.ims.serviceInterface;

import java.util.Optional;

import com.back.ims.entity.User;

public interface LoginServiceInterface {

	Optional<User> validateUserByEmail(User sentUser);

}
