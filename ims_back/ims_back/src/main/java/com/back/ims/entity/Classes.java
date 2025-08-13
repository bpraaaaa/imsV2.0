package com.back.ims.entity;

import java.util.List;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Data 
@Entity
@Table(name = "classes")//, 
	//uniqueConstraints = @UniqueConstraint(columnNames = {"std", "division"}) )
public class Classes {
	
	@Id 
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int class_id;
	
	@Column(name = "std", nullable = false)
	private int std;
	
	@Column(name = "division", nullable = false)
	private char division;
	
	
	//////////////////////Classes -> User ////////////////////////////
	
	@OneToOne
	@JoinColumn(name = "teacher", referencedColumnName = "user_id", nullable = false, unique = true) //owning side
	private User teacher;

	/////////////////////////////////////////////////////
	/////////////////////////////////////////////////////
	
	
	@OneToMany
	@JoinTable(name = "class_to_studs_join",
			joinColumns = @JoinColumn(name = "owner_class_id"),
			inverseJoinColumns = @JoinColumn(name = "child_stud_id"))
	private List<User> students;
	
	//////////////////////Classes -> User ////////////////////////////
	

}
