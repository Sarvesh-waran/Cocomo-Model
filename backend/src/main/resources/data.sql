-- =============================================
-- COCOMO Estimator - Seed Data
-- =============================================

-- Default Users (passwords are BCrypt hashed)
-- Admin@123    -> $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
-- Manager@123  -> $2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi
-- Dev@123      -> $2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi

INSERT IGNORE INTO users (id, name, email, password, role, created_at) VALUES 
  (1, 'System Admin', 'admin@cocomo.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ADMIN', CURRENT_TIMESTAMP()),
  (2, 'Project Manager', 'manager@cocomo.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'MANAGER', CURRENT_TIMESTAMP()),
  (3, 'Alice Developer', 'dev@cocomo.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'DEVELOPER', CURRENT_TIMESTAMP()),
  (4, 'Bob Engineer', 'bob@cocomo.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'DEVELOPER', CURRENT_TIMESTAMP());

-- Sample Projects
INSERT IGNORE INTO projects (id, project_name, project_type, kloc, estimated_effort, estimated_time, estimated_team_size, estimated_cost, created_by, created_at) VALUES 
  (1, 'E-Commerce Platform', 'SEMI_DETACHED', 32.0, 97.41, 14.2, 7, 779280, 2, CURRENT_TIMESTAMP()),
  (2, 'Banking Core System', 'EMBEDDED', 85.0, 491.15, 19.8, 25, 3929200, 2, CURRENT_TIMESTAMP()),
  (3, 'HR Management App', 'ORGANIC', 18.0, 45.78, 11.6, 4, 366240, 2, CURRENT_TIMESTAMP()),
  (4, 'Inventory Microservice', 'ORGANIC', 8.5, 20.88, 9.1, 3, 167040, 2, CURRENT_TIMESTAMP());

-- Sample Progress Updates
INSERT IGNORE INTO progress (id, project_id, developer_id, developer_name, progress_percentage, hours_worked, status, notes, update_date, created_at) VALUES 
  (1, 1, 3, 'Alice Developer', 65, 340, 'ON_TRACK', 'Frontend modules complete. Working on API integration.', '2025-03-10', CURRENT_TIMESTAMP()),
  (2, 2, 4, 'Bob Engineer', 30, 510, 'DELAYED', 'Core banking rules taking longer than expected.', '2025-03-09', CURRENT_TIMESTAMP()),
  (3, 3, 3, 'Alice Developer', 90, 210, 'COMPLETED', 'All features done. Final testing phase.', '2025-03-11', CURRENT_TIMESTAMP()),
  (4, 4, 4, 'Bob Engineer', 50, 120, 'ON_TRACK', 'Service layer complete. Writing unit tests.', '2025-03-12', CURRENT_TIMESTAMP());
