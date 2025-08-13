package com.back.ims.repositoryInterface;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.back.ims.entity.Attendance;
import com.back.ims.entity.AttendanceRequest;
import java.util.List;


@Repository
public interface AttendanceRequestRepoInterface extends JpaRepository<AttendanceRequest, Integer> {

	////////////// get///////////////////

	Optional<AttendanceRequest> findByAttendance(Optional<Attendance> foundAtt);

}
