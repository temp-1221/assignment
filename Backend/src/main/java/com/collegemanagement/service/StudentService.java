package com.collegemanagement.service;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.collegemanagement.dto.StudentDTO;
import com.collegemanagement.repo.DepartmentRepository;
import com.collegemanagement.repo.StudentRepository;
import com.collegemanagement.entity.Student;
import com.collegemanagement.entity.Department;

@Service
public class StudentService {
	private final StudentRepository studentRepository;
	private final DepartmentRepository departmentRepository;

	@Autowired
	ModelMapper modelMapper;

	@Autowired
	public StudentService(StudentRepository studentRepository, DepartmentRepository departmentRepository) {
		this.studentRepository = studentRepository;
		this.departmentRepository = departmentRepository;
	}

	public List<StudentDTO> getAllStudents() {
		return studentRepository.findAll().stream().map(s -> modelMapper.map(s, StudentDTO.class))
				.collect(Collectors.toList());
	}

	public StudentDTO getStudentById(Long id) {
		Student student = studentRepository.findById(id).orElseThrow(() -> new RuntimeException("Student not found"));
		return modelMapper.map(student, StudentDTO.class);
	}

	public StudentDTO createStudent(StudentDTO studentDTO) {

		Department department = departmentRepository.findById(studentDTO.getDepartmentId())
				.orElseThrow(() -> new RuntimeException("Department not found"));
		Student student = new Student();
		student.setName(studentDTO.getName());
		student.setDepartment(department);
		Student saved = studentRepository.save(student);
		return modelMapper.map(saved, StudentDTO.class);
	}

	public StudentDTO updateStudent(Long id, StudentDTO studentDTO) {
		Student existing = studentRepository.findById(id).orElseThrow(() -> new RuntimeException("Student not found"));
		if (studentDTO.getName() != null) existing.setName(studentDTO.getName());
		if (studentDTO.getDepartmentId() != null) {
			Department department = departmentRepository.findById(studentDTO.getDepartmentId())
					.orElseThrow(() -> new RuntimeException("Department not found"));
			existing.setDepartment(department);
		}
		Student saved = studentRepository.save(existing);
		return modelMapper.map(saved, StudentDTO.class);
	}

	public Boolean deleteStudent(Long id) {
		studentRepository.deleteById(id);
		return true;
	}

	public List<StudentDTO> searchStudentsByName(String name) {
		return studentRepository.findByNameContainingIgnoreCase(name).stream()
				.map(s -> modelMapper.map(s, StudentDTO.class)).collect(Collectors.toList());
	}
}
