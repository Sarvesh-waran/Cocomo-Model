package com.cocomo.config;

import com.cocomo.model.Progress;
import com.cocomo.model.Project;
import com.cocomo.model.User;
import com.cocomo.repository.ProgressRepository;
import com.cocomo.repository.ProjectRepository;
import com.cocomo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
@RequiredArgsConstructor
public class InMemDataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProjectRepository projectRepository;
    private final ProgressRepository progressRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() > 0) return;

        System.out.println("Seeding in-memory data...");

        // Users
        User admin = User.builder()
            .name("System Admin")
            .email("admin@cocomo.com")
            .password(passwordEncoder.encode("Admin@123"))
            .role(User.Role.ADMIN)
            .build();

        User manager = User.builder()
            .name("Project Manager")
            .email("manager@cocomo.com")
            .password(passwordEncoder.encode("Manager@123"))
            .role(User.Role.MANAGER)
            .build();

        User dev1 = User.builder()
            .name("Alice Developer")
            .email("dev@cocomo.com")
            .password(passwordEncoder.encode("Dev@123"))
            .role(User.Role.DEVELOPER)
            .build();

        User dev2 = User.builder()
            .name("Bob Engineer")
            .email("bob@cocomo.com")
            .password(passwordEncoder.encode("Dev@123"))
            .role(User.Role.DEVELOPER)
            .build();

        userRepository.save(admin);
        userRepository.save(manager);
        userRepository.save(dev1);
        userRepository.save(dev2);

        // Projects
        Project p1 = Project.builder()
            .projectName("E-Commerce Platform")
            .projectType(Project.ProjectType.SEMI_DETACHED)
            .kloc(32.0)
            .estimatedEffort(97.41)
            .estimatedTime(14.2)
            .estimatedTeamSize(7)
            .estimatedCost(779280.0)
            .createdBy(manager.getId())
            .assignedDeveloperId(dev1.getId())
            .assignedDeveloperName(dev1.getName())
            .build();

        Project p2 = Project.builder()
            .projectName("Banking Core System")
            .projectType(Project.ProjectType.EMBEDDED)
            .kloc(85.0)
            .estimatedEffort(491.15)
            .estimatedTime(19.8)
            .estimatedTeamSize(25)
            .estimatedCost(3929200.0)
            .createdBy(manager.getId())
            .assignedDeveloperId(dev2.getId())
            .assignedDeveloperName(dev2.getName())
            .build();

        Project p3 = Project.builder()
            .projectName("HR Management App")
            .projectType(Project.ProjectType.ORGANIC)
            .kloc(18.0)
            .estimatedEffort(45.78)
            .estimatedTime(11.6)
            .estimatedTeamSize(4)
            .estimatedCost(366240.0)
            .createdBy(manager.getId())
            .build();

        projectRepository.save(p1);
        projectRepository.save(p2);
        projectRepository.save(p3);

        // Progress
        progressRepository.save(Progress.builder()
            .projectId(p1.getId())
            .developerId(dev1.getId())
            .developerName(dev1.getName())
            .progressPercentage(65)
            .hoursWorked(340)
            .status(Progress.Status.ON_TRACK)
            .notes("Frontend modules complete. Working on API integration.")
            .updateDate(LocalDate.now())
            .build());

        progressRepository.save(Progress.builder()
            .projectId(p2.getId())
            .developerId(dev2.getId())
            .developerName(dev2.getName())
            .progressPercentage(30)
            .hoursWorked(510)
            .status(Progress.Status.DELAYED)
            .notes("Core banking rules taking longer than expected.")
            .updateDate(LocalDate.now())
            .build());

        System.out.println("In-memory data seeding complete.");
    }
}
