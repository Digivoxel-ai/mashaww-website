-- MASSHAW Events & Advertising LLP — Contact Enquiry Schema
-- Compatible with MySQL 8.0+ / MariaDB 10.4+ (GoDaddy cPanel / phpMyAdmin)
--
-- Usage in cPanel / phpMyAdmin:
--   1. Create database `masshaw_db` (GoDaddy prefixes it, e.g. `cpaneluser_masshaw_db`).
--   2. Select that database in phpMyAdmin.
--   3. Import this file (tables are created in the currently selected database).
--
-- Keep this file OUTSIDE public_html (do not upload to the public web root).

SET NAMES utf8mb4;
SET time_zone = '+00:00';

CREATE TABLE IF NOT EXISTS `enquiries` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `reference_id` VARCHAR(24) NOT NULL,
  `idempotency_key` CHAR(64) NOT NULL,
  `full_name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(254) NOT NULL,
  `phone` VARCHAR(15) NOT NULL,
  `event_date` DATE DEFAULT NULL,
  `event_categories` JSON NOT NULL,
  `other_event_description` VARCHAR(250) DEFAULT NULL,
  `estimated_budget` VARCHAR(60) DEFAULT NULL,
  `event_requirements` TEXT DEFAULT NULL,
  `enquiry_status` ENUM('new', 'in_review', 'contacted', 'closed', 'spam') NOT NULL DEFAULT 'new',
  `notification_status` ENUM('pending', 'sent', 'failed', 'skipped') NOT NULL DEFAULT 'pending',
  `notification_attempts` TINYINT UNSIGNED NOT NULL DEFAULT 0,
  `notification_last_error` VARCHAR(64) DEFAULT NULL,
  `notification_sent_at` DATETIME DEFAULT NULL,
  `submitted_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_enquiries_reference_id` (`reference_id`),
  UNIQUE KEY `uk_enquiries_idempotency_key` (`idempotency_key`),
  KEY `idx_enquiries_submitted_at` (`submitted_at`),
  KEY `idx_enquiries_enquiry_status` (`enquiry_status`),
  KEY `idx_enquiries_notification_status` (`notification_status`, `notification_attempts`),
  KEY `idx_enquiries_email` (`email`),
  KEY `idx_enquiries_phone` (`phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `notification_logs` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `enquiry_id` BIGINT UNSIGNED NOT NULL,
  `channel` ENUM('email') NOT NULL DEFAULT 'email',
  `status` ENUM('sent', 'failed', 'skipped') NOT NULL,
  `attempt_number` TINYINT UNSIGNED NOT NULL,
  `error_code` VARCHAR(64) DEFAULT NULL,
  `attempted_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_notification_logs_enquiry` (`enquiry_id`, `attempted_at`),
  CONSTRAINT `fk_notification_logs_enquiry`
    FOREIGN KEY (`enquiry_id`) REFERENCES `enquiries` (`id`)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `rate_limits` (
  `bucket_key` CHAR(64) NOT NULL,
  `scope` VARCHAR(32) NOT NULL,
  `hits` INT UNSIGNED NOT NULL DEFAULT 0,
  `window_reset_at` DATETIME NOT NULL,
  PRIMARY KEY (`bucket_key`),
  KEY `idx_rate_limits_window_reset` (`window_reset_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
