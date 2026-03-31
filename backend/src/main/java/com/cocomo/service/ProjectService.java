package com.cocomo.service;

import com.cocomo.dto.ProjectDto;
import com.cocomo.model.Project;
import com.cocomo.model.User;
import com.cocomo.repository.ProjectRepository;
import com.cocomo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;
    private final CocomoService cocomoService;

    public Project create(ProjectDto.Request req, User currentUser) {
        CocomoService.CocomoResult calc = cocomoService.calculate(req.getProjectType(), req.getKloc());

        Project project = Project.builder()
            .projectName(req.getProjectName())
            .projectType(Project.ProjectType.valueOf(req.getProjectType().toUpperCase().replace("-","_")))
            .kloc(req.getKloc())
            .estimatedEffort(calc.effort())
            .estimatedTime(calc.developmentTime())
            .estimatedTeamSize(calc.teamSize())
            .estimatedCost(calc.estimatedCost())
            .description(req.getDescription())
            .createdBy(currentUser.getId())
            .assignedDeveloperId(req.getAssignedDeveloperId())
            .assignedDeveloperName(req.getAssignedDeveloperId() != null 
                ? userRepository.findById(req.getAssignedDeveloperId()).map(User::getName).orElse(null) 
                : null)
            .build();

        return projectRepository.save(project);
    }

    public List<Project> getAll(User currentUser) {
        List<Project> projects = projectRepository.findAll();
        if (currentUser.getRole() == User.Role.DEVELOPER) {
            return projects.stream()
                .filter(p -> currentUser.getId().equals(p.getAssignedDeveloperId()))
                .collect(java.util.stream.Collectors.toList());
        }
        return projects;
    }

    public Project getById(Long id) {
        return projectRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Project not found: " + id));
    }

    public Project update(Long id, ProjectDto.Request req) {
        Project project = getById(id);
        CocomoService.CocomoResult calc = cocomoService.calculate(req.getProjectType(), req.getKloc());

        project.setProjectName(req.getProjectName());
        project.setProjectType(Project.ProjectType.valueOf(req.getProjectType().toUpperCase().replace("-","_")));
        project.setKloc(req.getKloc());
        project.setEstimatedEffort(calc.effort());
        project.setEstimatedTime(calc.developmentTime());
        project.setEstimatedTeamSize(calc.teamSize());
        project.setEstimatedCost(calc.estimatedCost());
        project.setDescription(req.getDescription());
        project.setAssignedDeveloperId(req.getAssignedDeveloperId());
        project.setAssignedDeveloperName(req.getAssignedDeveloperId() != null 
            ? userRepository.findById(req.getAssignedDeveloperId()).map(User::getName).orElse(null) 
            : null);

        return projectRepository.save(project);
    }

    public void delete(Long id) {
        projectRepository.deleteById(id);
    }
}
