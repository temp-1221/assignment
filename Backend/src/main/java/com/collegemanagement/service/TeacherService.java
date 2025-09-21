package com.collegemanagement.service;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.collegemanagement.dto.TeacherDTO;
import com.collegemanagement.repo.DepartmentRepository;
import com.collegemanagement.repo.TeacherRepository;
import com.collegemanagement.entity.Teacher;
import com.collegemanagement.entity.Department;

@Service
public class TeacherService {
	private final TeacherRepository teacherRepository;
	private final DepartmentRepository departmentRepository;

	@Autowired
	ModelMapper modelMapper;

	@Autowired
	public TeacherService(TeacherRepository teacherRepository, DepartmentRepository departmentRepository) {
		this.teacherRepository = teacherRepository;
		this.departmentRepository = departmentRepository;
	}

	public List<TeacherDTO> getAllTeachers() {
		return teacherRepository.findAll().stream().map(t -> modelMapper.map(t, TeacherDTO.class))
				.collect(Collectors.toList());
	}

	public TeacherDTO getTeacherById(Long id) {
		Teacher teacher = teacherRepository.findById(id).orElseThrow(() -> new RuntimeException("Teacher not found"));
		return modelMapper.map(teacher, TeacherDTO.class);
	}

	public TeacherDTO createTeacher(TeacherDTO teacherDTO) {
		Department department = departmentRepository.findById(teacherDTO.getDepartmentId())
				.orElseThrow(() -> new RuntimeException("Department not found"));
		Teacher teacher = new Teacher();
		teacher.setName(teacherDTO.getName());
		teacher.setDepartment(department);
		Teacher saved = teacherRepository.save(teacher);
		return modelMapper.map(saved, TeacherDTO.class);
	}

	public TeacherDTO updateTeacher(Long id, TeacherDTO teacherDTO) {
		Teacher existing = teacherRepository.findById(id).orElseThrow(() -> new RuntimeException("Teacher not found"));
		if (teacherDTO.getName() != null) existing.setName(teacherDTO.getName());
		if (teacherDTO.getDepartmentId() != null) {
			Department department = departmentRepository.findById(teacherDTO.getDepartmentId())
					.orElseThrow(() -> new RuntimeException("Department not found"));
			existing.setDepartment(department);
		}
		Teacher saved = teacherRepository.save(existing);
		return modelMapper.map(saved, TeacherDTO.class);
	}

	public Boolean deleteTeacher(Long id) {
		teacherRepository.deleteById(id);
		return true;
	}

	public List<TeacherDTO> searchTeachersByName(String name) {
		return teacherRepository.findByNameContainingIgnoreCase(name).stream()
				.map(t -> modelMapper.map(t, TeacherDTO.class)).collect(Collectors.toList());
	}
}
