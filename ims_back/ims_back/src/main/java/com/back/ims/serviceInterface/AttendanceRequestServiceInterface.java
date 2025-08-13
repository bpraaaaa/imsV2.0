package com.back.ims.serviceInterface;

import java.util.List;
import java.util.Optional;

import org.springframework.web.bind.annotation.PathVariable;

import com.back.ims.entity.AttendanceRequest;

public interface AttendanceRequestServiceInterface {

	////////////// get///////////////////
	
	List<AttendanceRequest> getAllAttReq();
	
	Optional<AttendanceRequest> getAttReqById(int id);
	
	Optional<AttendanceRequest> getAttReqByAttId(int id);

}
