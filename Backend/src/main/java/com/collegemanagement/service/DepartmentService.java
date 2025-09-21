package com.collegemanagement.service;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.collegemanagement.dto.DepartmentDTO;
import com.collegemanagement.repo.DepartmentRepository;
import com.collegemanagement.entity.Department;

@Service
public class DepartmentService {
	private final DepartmentRepository departmentRepository;

	@Autowired
	ModelMapper modelMapper;

	@Autowired
	public DepartmentService(DepartmentRepository departmentRepository) {
		this.departmentRepository = departmentRepository;
	}

	public List<DepartmentDTO> getAllDepartments() {
		return departmentRepository.findAll().stream().map(d -> modelMapper.map(d, DepartmentDTO.class))
				.collect(Collectors.toList());
	}

	public DepartmentDTO getDepartmentById(Long id) {
		Department department = departmentRepository.findById(id).orElseThrow(() -> new RuntimeException("Department not found"));
		return modelMapper.map(department, DepartmentDTO.class);

	}

	public DepartmentDTO createDepartment(DepartmentDTO departmentDTO) {
		Department department = modelMapper.map(departmentDTO, Department.class);
		Department saved = departmentRepository.save(department);
		return modelMapper.map(saved, DepartmentDTO.class);
	}

	public DepartmentDTO updateDepartment(Long id, DepartmentDTO departmentDTO) {
		Department existing = departmentRepository.findById(id).orElseThrow(() -> new RuntimeException("Department not found"));
		existing.setName(departmentDTO.getName());
		Department saved = departmentRepository.save(existing);
		return modelMapper.map(saved, DepartmentDTO.class);
	}

	public Boolean deleteDepartment(Long id) {
		departmentRepository.deleteById(id);
		return true;
	}

	public List<DepartmentDTO> searchDepartmentsByName(String name) {
		return departmentRepository.findByNameContainingIgnoreCase(name).stream()
				.map(d -> modelMapper.map(d, DepartmentDTO.class)).collect(Collectors.toList());
	}
}
