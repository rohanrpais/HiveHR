-- ============================================================
--  Employee Management System — MySQL Setup Script
--  Run this BEFORE starting the backend server
-- ============================================================

-- Step 1: Create the database
CREATE DATABASE IF NOT EXISTS emp_mgmt;
USE emp_mgmt;

-- Step 2: Create the employees table
CREATE TABLE IF NOT EXISTS employees (
  id          INT           NOT NULL AUTO_INCREMENT,
  name        VARCHAR(100)  NOT NULL,
  email       VARCHAR(150)  NOT NULL UNIQUE,
  department  VARCHAR(80)   NOT NULL,
  salary      DECIMAL(12,2) NOT NULL CHECK (salary > 0),
  created_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Step 3: (Optional) Insert sample data for testing
INSERT INTO employees (name, email, department, salary) VALUES
  ('Priya Sharma',    'priya.sharma@company.com',    'Engineering', 95000),
  ('Arjun Mehta',     'arjun.mehta@company.com',     'Marketing',   72000),
  ('Divya Nair',      'divya.nair@company.com',      'HR',          65000),
  ('Karan Patel',     'karan.patel@company.com',     'Finance',     88000),
  ('Sneha Reddy',     'sneha.reddy@company.com',     'Design',      78000);

-- Verify
SELECT * FROM employees;
