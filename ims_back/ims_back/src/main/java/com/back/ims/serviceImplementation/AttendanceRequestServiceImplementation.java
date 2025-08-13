package com.back.ims.serviceImplementation;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.back.ims.entity.Attendance;
import com.back.ims.entity.AttendanceRequest;
import com.back.ims.repositoryInterface.AttendanceRepoInterface;
import com.back.ims.repositoryInterface.AttendanceRequestRepoInterface;
import com.back.ims.serviceInterface.AttendanceRequestServiceInterface;

@Service
public class AttendanceRequestServiceImplementation implements AttendanceRequestServiceInterface{
	
	@Autowired
	AttendanceRequestRepoInterface attReqRepo;
	@Autowired
	AttendanceRepoInterface attRepo;

	////////////// get///////////////////

	@Override
	public List<AttendanceRequest> getAllAttReq() {
		return attReqRepo.findAll();
	}

	@Override
	public Optional<AttendanceRequest> getAttReqById(int id) {
		return attReqRepo.findById(id);
	}

	@Override
	public Optional<AttendanceRequest> getAttReqByAttId(int id) {
		Optional<Attendance> foundAtt = attRepo.findById(id);
		
		return attReqRepo.findByAttendance(foundAtt);
		
	}

}
