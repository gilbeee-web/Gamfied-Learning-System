-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 22, 2026 at 04:26 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `gamifiednumeracydb_new`
--

-- --------------------------------------------------------

--
-- Table structure for table `audits`
--

CREATE TABLE `audits` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_type` varchar(255) DEFAULT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `event` varchar(255) NOT NULL,
  `auditable_type` varchar(255) NOT NULL,
  `auditable_id` bigint(20) UNSIGNED NOT NULL,
  `old_values` text DEFAULT NULL,
  `new_values` text DEFAULT NULL,
  `custom_properties` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`custom_properties`)),
  `url` text DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` varchar(1023) DEFAULT NULL,
  `tags` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `chapters`
--

CREATE TABLE `chapters` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `chapters`
--

INSERT INTO `chapters` (`id`, `title`, `created_at`, `updated_at`) VALUES
(1, 'Number and Operations', '2025-09-18 06:32:57', '2025-09-18 06:32:57'),
(2, 'Geometry and Measurement', '2025-09-18 06:33:27', '2025-09-18 06:33:27');

-- --------------------------------------------------------

--
-- Table structure for table `choices`
--

CREATE TABLE `choices` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `question_id` bigint(20) UNSIGNED NOT NULL,
  `choice_text_en` text NOT NULL,
  `choice_text_fil` text DEFAULT NULL,
  `choice_image` varchar(255) DEFAULT NULL,
  `is_correct` tinyint(1) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `choices`
--

INSERT INTO `choices` (`id`, `question_id`, `choice_text_en`, `choice_text_fil`, `choice_image`, `is_correct`, `created_at`, `updated_at`) VALUES
(1, 1, 'Triangle', 'Tatsulok', NULL, 1, NULL, NULL),
(2, 1, 'Square', 'Parisukat', NULL, 0, NULL, NULL),
(3, 1, 'Rectangle', 'Parihaba', NULL, 0, NULL, NULL),
(4, 2, 'Triangle', 'Tatsulok', NULL, 0, NULL, NULL),
(5, 2, 'Square', 'Parisukat', NULL, 0, NULL, NULL),
(6, 2, 'Rectangle', 'Parihaba', NULL, 1, NULL, NULL),
(7, 3, 'Triangle', 'Tatsulok', NULL, 0, NULL, NULL),
(8, 3, 'Square', 'Parisukat', NULL, 1, NULL, NULL),
(9, 3, 'Rectangle', 'Parihaba', NULL, 0, NULL, NULL),
(10, 4, 'Triangle', 'Tatsulok', NULL, 0, NULL, NULL),
(11, 4, 'Square', 'Parisukat', NULL, 0, NULL, NULL),
(12, 4, 'Rectangle', 'Parihaba', NULL, 1, NULL, NULL),
(13, 5, 'Triangle', 'Tatsulok', NULL, 1, NULL, NULL),
(14, 5, 'Square', 'Parisukat', NULL, 0, NULL, NULL),
(15, 5, 'Rectangle', 'Parihaba', NULL, 0, NULL, NULL),
(16, 6, '7:00', '7:00', NULL, 1, '2025-09-22 05:30:13', '2025-09-22 05:30:13'),
(17, 6, '6:00', '6:00', NULL, 0, '2025-09-22 05:30:13', '2025-09-22 05:30:13'),
(18, 6, '8:00', '8:00', NULL, 0, '2025-09-22 05:30:13', '2025-09-22 05:30:13'),
(19, 7, '12:30', '12:30', NULL, 0, '2025-09-22 05:35:26', '2025-09-22 05:35:26'),
(20, 7, '11:30', '11:30', NULL, 1, '2025-09-22 05:35:26', '2025-09-22 05:35:26'),
(21, 7, '12:00', '12:00', NULL, 0, '2025-09-22 05:35:26', '2025-09-22 05:35:26'),
(22, 8, '9:00', '9:00', NULL, 1, '2025-09-22 05:36:38', '2025-09-22 05:36:38'),
(23, 8, '10:00', '10:00', NULL, 0, '2025-09-22 05:36:38', '2025-09-22 05:36:38'),
(24, 8, '9:30', '9:30', NULL, 0, '2025-09-22 05:36:38', '2025-09-22 05:36:38'),
(25, 9, '3:15', '3:15', NULL, 1, '2025-09-22 05:57:36', '2025-09-22 05:57:36'),
(26, 9, '2:15', '2:15', NULL, 0, '2025-09-22 05:57:36', '2025-09-22 05:57:36'),
(27, 9, '3:30', '3:30', NULL, 0, '2025-09-22 05:57:36', '2025-09-22 05:57:36'),
(28, 10, '3:45', '3:45', NULL, 0, '2025-09-22 05:58:28', '2025-09-22 05:58:28'),
(29, 10, '4:00', '4:00', NULL, 1, '2025-09-22 05:58:28', '2025-09-22 05:58:28'),
(30, 10, '3:00', '3:00', NULL, 0, '2025-09-22 05:58:28', '2025-09-22 05:58:28'),
(31, 11, 'Triangle', 'Tatsulok', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-choice-triangle-pizza.png', 1, '2025-09-24 22:59:04', '2025-09-24 22:59:04'),
(32, 11, 'Square', 'Parisukat', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-choice-square-pizza.png\r\n', 0, '2025-09-24 22:59:04', '2025-09-24 22:59:04'),
(33, 11, 'Circle', 'Bilog', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-choice-circle-plate.png\r\n', 0, '2025-09-24 22:59:04', '2025-09-24 22:59:04'),
(34, 12, 'Square', 'Parisukat', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-choice-square-sandwich.png\r\n', 1, '2025-09-24 23:00:44', '2025-09-24 23:00:44'),
(35, 12, 'Triangle', 'Tatsulok', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-choice-triangle-sandwich.png\r\n', 0, '2025-09-24 23:00:44', '2025-09-24 23:00:44'),
(36, 12, 'Circle', 'Bilog', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-choice-circle-clock.png\r\n', 0, '2025-09-24 23:00:44', '2025-09-24 23:00:44'),
(37, 13, 'Circle', 'Bilog', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-choice-circle-clock.png\r\n', 1, '2025-09-24 23:01:05', '2025-09-24 23:01:05'),
(38, 13, 'Square', 'Parisukat', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-choice-square-clock.png\r\n', 0, '2025-09-24 23:01:05', '2025-09-24 23:01:05'),
(39, 13, 'Triangle', 'Tatsulok', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-choice-triangle-pizza.png\r\n', 0, '2025-09-24 23:01:05', '2025-09-24 23:01:05'),
(40, 14, 'Square', 'Parisukat', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-choice-square-plate.png\r\n', 1, '2025-09-24 23:01:17', '2025-09-24 23:01:17'),
(41, 14, 'Triangle', 'Tatsulok', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-choice-triangle-pizza.png\r\n', 0, '2025-09-24 23:01:17', '2025-09-24 23:01:17'),
(42, 14, 'Circle', 'Bilog', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-choice-circle-plate.png\r\n', 0, '2025-09-24 23:01:17', '2025-09-24 23:01:17'),
(43, 15, 'Circle', 'Bilog', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-choice-circle-button.png\r\n', 1, '2025-09-24 23:01:29', '2025-09-24 23:01:29'),
(44, 15, 'Square', 'Parisukat', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-choice-square-button.png\r\n', 0, '2025-09-24 23:01:29', '2025-09-24 23:01:29'),
(45, 15, 'Triangle', 'Tatsulok', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-choice-triangle-sandwich.png\r\n', 0, '2025-09-24 23:01:29', '2025-09-24 23:01:29'),
(46, 16, '2', '2', NULL, 0, NULL, NULL),
(47, 16, '3', '3', NULL, 1, NULL, NULL),
(48, 16, '4', '4', NULL, 0, NULL, NULL),
(49, 17, 'Rectangle', 'Parihaba', NULL, 0, NULL, NULL),
(50, 17, 'Triangle', 'Tatsulok', NULL, 1, NULL, NULL),
(51, 17, 'Square', 'Parisukat', NULL, 0, NULL, NULL),
(52, 18, '3', '3', NULL, 0, NULL, NULL),
(53, 18, '4', '4', NULL, 1, NULL, NULL),
(54, 18, '5', '5', NULL, 0, NULL, NULL),
(55, 19, 'Equal', 'Pantay-pantay', NULL, 1, NULL, NULL),
(56, 19, 'Unequal', 'Hindi pantay-pantay', NULL, 0, NULL, NULL),
(57, 19, 'Curved', 'Bilog', NULL, 0, NULL, NULL),
(58, 20, 'Triangle', 'Tatsulok', NULL, 0, NULL, NULL),
(59, 20, 'Square', 'Parisukat', NULL, 1, NULL, NULL),
(60, 20, 'Rectangle', 'Parihaba', NULL, 0, NULL, NULL),
(61, 21, 'Square', 'Parisukat', NULL, 1, NULL, NULL),
(62, 21, 'Rectangle', 'Parihaba', NULL, 0, NULL, NULL),
(63, 21, 'Triangle', 'Tatsulok', NULL, 0, NULL, NULL),
(64, 22, '3', '3', NULL, 0, NULL, NULL),
(65, 22, '4', '4', NULL, 1, NULL, NULL),
(66, 22, '6', '6', NULL, 0, NULL, NULL),
(67, 23, 'Triangle', 'Tatsulok', NULL, 0, NULL, NULL),
(68, 23, 'Square', 'Parisukat', NULL, 1, NULL, NULL),
(69, 23, 'Rectangle', 'Parihaba', NULL, 0, NULL, NULL),
(70, 24, 'Triangle', 'Tatsulok', NULL, 1, NULL, NULL),
(71, 24, 'Rectangle', 'Parihaba', NULL, 0, NULL, NULL),
(72, 24, 'Both', 'Pareho', NULL, 0, NULL, NULL),
(73, 25, 'Rectangle', 'Parihaba', NULL, 1, NULL, NULL),
(74, 25, 'Square', 'Parisukat', NULL, 0, NULL, NULL),
(75, 25, 'Triangle', 'Tatsulok', NULL, 0, NULL, NULL),
(76, 26, 'Big Hand', 'Malaking Kamay', NULL, 0, NULL, NULL),
(77, 26, 'Hour Hand', 'Hour hand', NULL, 1, NULL, NULL),
(78, 26, 'Small Hand', 'Maliit na Kamay', NULL, 0, NULL, NULL),
(79, 27, 'Minute Hand', 'Minutes Hand', NULL, 1, NULL, NULL),
(80, 27, 'Hour Hand', 'Hour Hand', NULL, 0, NULL, NULL),
(81, 27, 'Big Hand', 'Malaking Kamay', NULL, 0, NULL, NULL),
(82, 28, '12', '12', NULL, 1, NULL, NULL),
(83, 28, '10', '10', NULL, 0, NULL, NULL),
(84, 28, '24', '24', NULL, 0, NULL, NULL),
(85, 29, '15 minutes', '15 minuto', NULL, 0, NULL, NULL),
(86, 29, '30 minutes', '30 minuto', NULL, 1, NULL, NULL),
(87, 29, '45 minutes', '45 minuto', NULL, 0, NULL, NULL),
(88, 30, '15 minutes', '15 minuto', NULL, 1, NULL, NULL),
(89, 30, '30 minutes', '30 minuto', NULL, 0, NULL, NULL),
(90, 30, '45 minutes', '45 minuto', NULL, 0, NULL, NULL),
(91, 31, '7:15', '7:15', NULL, 1, NULL, NULL),
(92, 31, '7:30', '7:30', NULL, 0, NULL, NULL),
(93, 31, '7:45', '7:45', NULL, 0, NULL, NULL),
(94, 32, '12', '12', NULL, 1, NULL, NULL),
(95, 32, '6', '6', NULL, 0, NULL, NULL),
(96, 32, '3', '3', NULL, 0, NULL, NULL),
(97, 33, '12', '12', NULL, 1, NULL, NULL),
(98, 33, '3', '3', NULL, 0, NULL, NULL),
(99, 33, '6', '6', NULL, 0, NULL, NULL),
(100, 34, '9', '9', NULL, 0, NULL, NULL),
(102, 34, '11', '11', NULL, 1, NULL, NULL),
(103, 34, '12', '12', NULL, 0, NULL, NULL),
(104, 35, '12', '12', NULL, 0, NULL, NULL),
(105, 35, '13', '13', NULL, 1, NULL, NULL),
(106, 35, '14', '14', NULL, 0, NULL, NULL),
(107, 36, '11', '11', NULL, 0, NULL, NULL),
(108, 36, '12', '12', NULL, 1, NULL, NULL),
(109, 36, '13', '13', NULL, 0, NULL, NULL),
(110, 37, '13', '13', NULL, 0, NULL, NULL),
(111, 37, '14', '14', NULL, 1, NULL, NULL),
(112, 37, '15', '15', NULL, 0, NULL, NULL),
(113, 38, '15', '15', NULL, 0, NULL, NULL),
(114, 38, '16', '16', NULL, 1, NULL, NULL),
(115, 38, '17', '17', NULL, 0, NULL, NULL),
(116, 39, '2', '2', NULL, 0, NULL, NULL),
(117, 39, '3', '3', NULL, 1, NULL, NULL),
(118, 39, '4', '4', NULL, 0, NULL, NULL),
(119, 40, '3', '3', NULL, 0, NULL, NULL),
(120, 40, '4', '4', NULL, 1, NULL, NULL),
(121, 40, '5', '5', NULL, 0, NULL, NULL),
(122, 41, '4', '4', NULL, 0, NULL, NULL),
(123, 41, '5', '5', NULL, 1, NULL, NULL),
(124, 41, '6', '6', NULL, 0, NULL, NULL),
(125, 42, '5', '5', NULL, 0, NULL, NULL),
(126, 42, '6', '6', NULL, 1, NULL, NULL),
(127, 42, '7', '7', NULL, 0, NULL, NULL),
(128, 43, '6', '6', NULL, 0, NULL, NULL),
(129, 43, '7', '7', NULL, 1, NULL, NULL),
(130, 43, '8', '8', NULL, 0, NULL, NULL),
(131, 44, '7', '7', NULL, 0, NULL, NULL),
(132, 44, '8', '8', NULL, 1, NULL, NULL),
(133, 44, '9', '9', NULL, 0, NULL, NULL),
(134, 45, '8', '8', NULL, 0, NULL, NULL),
(135, 45, '9', '9', NULL, 1, NULL, NULL),
(136, 45, '10', '10', NULL, 0, NULL, NULL),
(137, 46, '6', '6', NULL, 0, NULL, NULL),
(138, 46, '7', '7', NULL, 1, NULL, NULL),
(139, 46, '8', '8', NULL, 0, NULL, NULL),
(140, 47, '7', '7', NULL, 0, NULL, NULL),
(141, 47, '8', '8', NULL, 1, NULL, NULL),
(142, 47, '9', '9', NULL, 0, NULL, NULL),
(143, 48, '8', '8', NULL, 0, NULL, NULL),
(144, 48, '9', '9', NULL, 1, NULL, NULL),
(145, 48, '10', '10', NULL, 0, NULL, NULL),
(146, 49, '6', '6', NULL, 0, NULL, NULL),
(147, 49, '7', '7', NULL, 1, NULL, NULL),
(148, 49, '8', '8', NULL, 0, NULL, NULL),
(149, 50, '8', '8', NULL, 0, NULL, NULL),
(150, 50, '9', '9', NULL, 1, NULL, NULL),
(151, 50, '10', '10', NULL, 0, NULL, NULL),
(152, 51, '7', '7', NULL, 0, NULL, NULL),
(153, 51, '8', '8', NULL, 1, NULL, NULL),
(154, 51, '9', '9', NULL, 0, NULL, NULL),
(155, 52, '8', '8', NULL, 0, NULL, NULL),
(156, 52, '9', '9', NULL, 1, NULL, NULL),
(157, 52, '10', '10', NULL, 0, NULL, NULL),
(158, 53, '8', '8', NULL, 0, NULL, NULL),
(159, 53, '9', '9', NULL, 1, NULL, NULL),
(160, 53, '10', '10', NULL, 0, NULL, NULL),
(161, 54, '80', '80', NULL, 1, NULL, NULL),
(162, 54, '8', '8', NULL, 0, NULL, NULL),
(163, 54, '82', '82', NULL, 0, NULL, NULL),
(164, 55, '4', '4', NULL, 1, NULL, NULL),
(165, 55, '7', '7', NULL, 0, NULL, NULL),
(166, 55, '47', '47', NULL, 0, NULL, NULL),
(167, 56, '6', '6', NULL, 0, NULL, NULL),
(168, 56, '3', '3', NULL, 1, NULL, NULL),
(169, 56, '63', '63', NULL, 0, NULL, NULL),
(170, 57, '5', '5', NULL, 1, NULL, NULL),
(171, 57, '50', '50', NULL, 0, NULL, NULL),
(172, 57, '35', '35', NULL, 0, NULL, NULL),
(173, 58, '2', '2', NULL, 1, NULL, NULL),
(174, 58, '9', '9', NULL, 0, NULL, NULL),
(175, 58, '29', '29', NULL, 0, NULL, NULL),
(176, 59, '47', '47', NULL, 1, NULL, NULL),
(177, 59, '74', '74', NULL, 0, NULL, NULL),
(178, 59, '11', '11', NULL, 0, NULL, NULL),
(179, 60, '7', '7', NULL, 1, NULL, NULL),
(180, 60, '70', '70', NULL, 0, NULL, NULL),
(181, 60, '0', '0', NULL, 0, NULL, NULL),
(182, 61, '2', '2', NULL, 1, NULL, NULL),
(183, 61, '4', '4', NULL, 0, NULL, NULL),
(184, 61, '24', '24', NULL, 0, NULL, NULL),
(185, 62, '6', '6', NULL, 0, NULL, NULL),
(186, 62, '60', '60', NULL, 1, NULL, NULL),
(187, 62, '66', '66', NULL, 0, NULL, NULL),
(188, 63, '29', '29', NULL, 1, NULL, NULL),
(189, 63, '92', '92', NULL, 0, NULL, NULL),
(190, 63, '11', '11', NULL, 0, NULL, NULL),
(191, 64, '9', '9', NULL, 0, NULL, NULL),
(192, 64, '45', '45', NULL, 1, NULL, NULL),
(193, 64, '54', '54', NULL, 0, NULL, NULL),
(194, 65, '3', '3', NULL, 0, NULL, NULL),
(195, 65, '7', '7', NULL, 1, NULL, NULL),
(196, 65, '73', '73', NULL, 0, NULL, NULL),
(197, 66, '8', '8', NULL, 0, NULL, NULL),
(198, 66, '7', '7', NULL, 1, NULL, NULL),
(199, 66, '87', '87', NULL, 0, NULL, NULL),
(200, 67, '35', '35', NULL, 0, NULL, NULL),
(201, 67, '45', '45', NULL, 1, NULL, NULL),
(202, 67, '55', '55', NULL, 0, NULL, NULL),
(203, 68, '4', '4', NULL, 0, NULL, NULL),
(204, 68, '40', '40', NULL, 1, NULL, NULL),
(205, 68, '14', '14', NULL, 0, NULL, NULL),
(206, 69, '25', '25', NULL, 1, NULL, NULL),
(207, 69, '52', '52', NULL, 0, NULL, NULL),
(208, 69, '50', '50', NULL, 0, NULL, NULL),
(209, 70, '34', '34', NULL, 1, NULL, NULL),
(210, 70, '29', '29', NULL, 0, NULL, NULL),
(211, 70, 'same', 'same', NULL, 0, NULL, NULL),
(212, 71, '35', '35', NULL, 0, NULL, NULL),
(213, 71, '45', '45', NULL, 1, NULL, NULL),
(214, 71, '55', '55', NULL, 0, NULL, NULL),
(215, 72, '38', '38', NULL, 0, NULL, NULL),
(216, 72, '40', '40', NULL, 1, NULL, NULL),
(217, 72, '49', '49', NULL, 0, NULL, NULL),
(218, 73, '50', '50', NULL, 0, NULL, NULL),
(219, 73, '59', '59', NULL, 1, NULL, NULL),
(220, 73, '61', '61', NULL, 0, NULL, NULL),
(221, 74, '36', '36', NULL, 1, NULL, NULL),
(222, 74, '63', '63', NULL, 0, NULL, NULL),
(223, 74, '9', '9', NULL, 0, NULL, NULL),
(224, 75, '3', '3', NULL, 1, NULL, NULL),
(225, 75, '7', '7', NULL, 0, NULL, NULL),
(226, 75, '2', '2', NULL, 0, NULL, NULL),
(227, 76, '10', '10', NULL, 0, NULL, NULL),
(228, 76, '4', '4', NULL, 1, NULL, NULL),
(229, 76, '5', '5', NULL, 0, NULL, NULL),
(230, 77, '13', '13', NULL, 0, NULL, NULL),
(231, 77, '6', '6', NULL, 0, NULL, NULL),
(232, 77, '5', '5', NULL, 1, NULL, NULL),
(233, 78, '9', '9', NULL, 0, NULL, NULL),
(234, 78, '7', '7', NULL, 1, NULL, NULL),
(235, 78, '8', '8', NULL, 0, NULL, NULL),
(236, 79, '0', '0', NULL, 0, NULL, NULL),
(237, 79, '6', '6', NULL, 1, NULL, NULL),
(238, 79, '7', '7', NULL, 0, NULL, NULL),
(239, 80, '15', '15', NULL, 0, NULL, NULL),
(240, 80, '5', '5', NULL, 1, NULL, NULL),
(241, 80, '2', '2', NULL, 0, NULL, NULL),
(242, 81, '3', '3', NULL, 1, NULL, NULL),
(243, 81, '9', '9', NULL, 0, NULL, NULL),
(244, 81, '2', '2', NULL, 0, NULL, NULL),
(245, 82, '10', '10', NULL, 0, NULL, NULL),
(246, 82, '6', '6', NULL, 1, NULL, NULL),
(247, 82, '4', '4', NULL, 0, NULL, NULL),
(248, 83, '1', '1', NULL, 0, NULL, NULL),
(249, 83, '7', '7', NULL, 1, NULL, NULL),
(250, 83, '12', '12', NULL, 0, NULL, NULL),
(251, 84, '3', '3', NULL, 0, NULL, NULL),
(252, 84, '7', '7', NULL, 1, NULL, NULL),
(253, 84, '10', '10', NULL, 0, NULL, NULL),
(254, 85, '11', '11', NULL, 0, NULL, NULL),
(255, 85, '5', '5', NULL, 1, NULL, NULL),
(256, 85, '3', '3', NULL, 0, NULL, NULL),
(257, 86, '16', '16', NULL, 0, NULL, NULL),
(258, 86, '4', '4', NULL, 1, NULL, NULL),
(259, 86, '6', '6', NULL, 0, NULL, NULL),
(260, 87, '7 - 3 = 4', '7 - 3 = 4', NULL, 0, NULL, NULL),
(261, 87, '7 - 4 = 3', '7 - 4 = 3', NULL, 1, NULL, NULL),
(262, 87, '4 - 3 = 1', '4 - 3 = 1', NULL, 0, NULL, NULL),
(263, 88, '8', '8', NULL, 0, NULL, NULL),
(264, 88, '0', '0', NULL, 1, NULL, NULL),
(265, 88, '4', '4', NULL, 0, NULL, NULL),
(266, 89, '20', '20', NULL, 0, NULL, NULL),
(267, 89, '10', '10', NULL, 0, NULL, NULL),
(268, 89, '0', '0', NULL, 1, NULL, NULL),
(269, 90, '13', '13', NULL, 0, NULL, NULL),
(270, 90, '1', '1', NULL, 1, NULL, NULL),
(271, 90, '6', '6', NULL, 0, NULL, NULL),
(272, 91, '10', '10', NULL, 0, NULL, NULL),
(273, 91, '0', '0', NULL, 1, NULL, NULL),
(274, 91, '5', '5', NULL, 0, NULL, NULL),
(275, 92, '11', '11', NULL, 0, NULL, NULL),
(276, 92, '7', '7', NULL, 1, NULL, NULL),
(277, 92, '9', '9', NULL, 0, NULL, NULL),
(278, 93, '8', '8', NULL, 0, NULL, NULL),
(279, 93, '6', '6', NULL, 1, NULL, NULL),
(280, 93, '7', '7', NULL, 0, NULL, NULL),
(281, 94, '4', '4', NULL, 0, NULL, NULL),
(282, 94, '8', '8', NULL, 1, NULL, NULL),
(283, 94, '12', '12', NULL, 0, NULL, NULL),
(284, 95, '1', '1', NULL, 0, NULL, NULL),
(285, 95, '7', '7', NULL, 1, NULL, NULL),
(286, 95, '12', '12', NULL, 0, NULL, NULL),
(287, 96, '5', '5', NULL, 0, NULL, NULL),
(288, 96, '6', '6', NULL, 1, NULL, NULL),
(289, 96, '8', '8', NULL, 0, NULL, NULL),
(293, 98, '7', '7', NULL, 0, NULL, NULL),
(294, 98, '12', '12', NULL, 1, NULL, NULL),
(295, 98, '15', '15', NULL, 0, NULL, NULL),
(296, 99, '5', '5', NULL, 1, NULL, NULL),
(297, 99, '6', '6', NULL, 0, NULL, NULL),
(298, 99, '15', '15', NULL, 0, NULL, NULL),
(299, 100, '7', '7', NULL, 0, NULL, NULL),
(300, 100, '10', '10', NULL, 1, NULL, NULL),
(301, 100, '15', '15', NULL, 0, NULL, NULL),
(302, 101, '6', '6', NULL, 0, NULL, NULL),
(303, 101, '0', '0', NULL, 1, NULL, NULL),
(304, 101, '60', '60', NULL, 0, NULL, NULL),
(305, 102, '8', '8', NULL, 0, NULL, NULL),
(306, 102, '0', '0', NULL, 1, NULL, NULL),
(307, 102, '80', '80', NULL, 0, NULL, NULL),
(308, 103, '9', '9', NULL, 0, NULL, NULL),
(309, 103, '0', '0', NULL, 1, NULL, NULL),
(310, 103, '90', '90', NULL, 0, NULL, NULL),
(311, 104, '0', '0', NULL, 1, NULL, NULL),
(312, 104, '1', '1', NULL, 0, NULL, NULL),
(313, 104, '10', '10', NULL, 0, NULL, NULL),
(314, 105, '7', '7', NULL, 0, NULL, NULL),
(315, 105, '0', '0', NULL, 1, NULL, NULL),
(316, 105, '70', '70', NULL, 0, NULL, NULL),
(317, 106, '8', '8', NULL, 0, NULL, NULL),
(318, 106, '15', '15', NULL, 1, NULL, NULL),
(319, 106, '35', '35', NULL, 0, NULL, NULL),
(320, 107, '6', '6', NULL, 0, NULL, NULL),
(321, 107, '8', '8', NULL, 1, NULL, NULL),
(322, 107, '24', '24', NULL, 0, NULL, NULL),
(323, 108, '9', '9', NULL, 0, NULL, NULL),
(324, 108, '18', '18', NULL, 1, NULL, NULL),
(325, 108, '36', '36', NULL, 0, NULL, NULL),
(326, 109, '9', '9', NULL, 0, NULL, NULL),
(327, 109, '20', '20', NULL, 1, NULL, NULL),
(328, 109, '45', '45', NULL, 0, NULL, NULL),
(329, 110, '9', '9', NULL, 0, NULL, NULL),
(330, 110, '14', '14', NULL, 1, NULL, NULL),
(331, 110, '27', '27', NULL, 0, NULL, NULL),
(332, 111, '3 + 3 + 3', '3 + 3 + 3', NULL, 0, NULL, NULL),
(333, 111, '4 + 4 + 4', '4 + 4 + 4', NULL, 1, NULL, NULL),
(334, 111, '3 + 4 + 5', '3 + 4 + 5', NULL, 0, NULL, NULL),
(335, 112, '2 x 2', '2 x 2', NULL, 0, NULL, NULL),
(336, 112, '2 x 4', '2 x 4', NULL, 1, NULL, NULL),
(337, 112, '4 x 4', '4 x 4', NULL, 0, NULL, NULL),
(338, 113, '3 x 1 = 3', '3 x 1 = 3', NULL, 0, NULL, NULL),
(339, 113, '3 x 0 = 0', '3 x 0 = 0', NULL, 1, NULL, NULL),
(340, 113, '3 x 3 = 9', '3 x 3 = 9', NULL, 0, NULL, NULL),
(341, 114, '2 x 3 = 3 x 2', '2 x 3 = 3 x 2', NULL, 1, NULL, NULL),
(342, 114, '2 x 0 = 0', '2 x 0 = 0', NULL, 0, NULL, NULL),
(343, 114, '2 x 1 = 2', '2 x 1 = 2', NULL, 0, NULL, NULL),
(344, 115, '4', '4', NULL, 0, NULL, NULL),
(345, 115, '0', '0', NULL, 1, NULL, NULL),
(346, 115, '8', '8', NULL, 0, NULL, NULL),
(347, 97, '6', '6', NULL, 0, NULL, NULL),
(348, 97, '8', '8', NULL, 1, NULL, NULL),
(349, 97, '12', '12', NULL, 0, NULL, NULL),
(350, 116, '7', '7', NULL, 0, NULL, NULL),
(351, 116, '12', '12', NULL, 1, NULL, NULL),
(352, 116, '15', '15', NULL, 0, NULL, NULL),
(353, 117, '7', '7', NULL, 0, NULL, NULL),
(354, 117, '12', '12', NULL, 1, NULL, NULL),
(355, 117, '15', '15', NULL, 0, NULL, NULL),
(356, 118, '7', '7', NULL, 0, NULL, NULL),
(357, 118, '10', '10', NULL, 1, NULL, NULL),
(358, 118, '15', '15', NULL, 0, NULL, NULL),
(359, 119, '15', '15', NULL, 0, NULL, NULL),
(360, 119, '36', '36', NULL, 1, NULL, NULL),
(361, 119, '42', '42', NULL, 0, NULL, NULL),
(362, 120, '15', '15', NULL, 0, NULL, NULL),
(363, 120, '40', '40', NULL, 0, NULL, NULL),
(364, 120, '44', '44', NULL, 1, NULL, NULL),
(365, 121, '9', '9', NULL, 0, NULL, NULL),
(366, 121, '24', '24', NULL, 1, NULL, NULL),
(367, 121, '30', '30', NULL, 0, NULL, NULL),
(368, 122, '9', '9', NULL, 0, NULL, NULL),
(369, 122, '24', '24', NULL, 1, NULL, NULL),
(370, 122, '30', '30', NULL, 0, NULL, NULL),
(371, 123, '10', '10', NULL, 0, NULL, NULL),
(372, 123, '30', '30', NULL, 1, NULL, NULL),
(373, 123, '40', '40', NULL, 0, NULL, NULL),
(374, 124, '10', '10', NULL, 0, NULL, NULL),
(375, 124, '30', '30', NULL, 1, NULL, NULL),
(376, 124, '40', '40', NULL, 0, NULL, NULL),
(377, 126, '4 x 3 = 3 x 4', '4 x 3 = 3 x 4', NULL, 0, NULL, NULL),
(378, 126, '4 x (3 x 2) = (4 x 3) x 2', '4 x (3 x 2) = (4 x 3) x 2', NULL, 1, NULL, NULL),
(379, 126, '4 x 10 = 4 x 5 + 4 x 5', '4 x 10 = 4 x 5 + 4 x 5', NULL, 0, NULL, NULL),
(380, 125, '4 x 3 = 3 x 4', '4 x 3 = 3 x 4', NULL, 1, NULL, NULL),
(381, 125, '4 x (3 x 2) = (4 x 3) x 2', '4 x (3 x 2) = (4 x 3) x 2', NULL, 0, NULL, NULL),
(382, 125, '4 x 10 = 4 x 5 + 4 x 5', '4 x 10 = 4 x 5 + 4 x 5', NULL, 0, NULL, NULL),
(383, 127, '4 x 3 = 3 x 4', '4 x 3 = 3 x 4', NULL, 0, NULL, NULL),
(384, 127, '4 x (3 x 2) = (4 x 3)  2', '4 x (3 x 2) = (4 x 3) x 2', NULL, 0, NULL, NULL),
(385, 127, '4 x 10 = 4 x 5 + 4 x 5', '4 x 10 = 4 x 5 + 4 x 5', NULL, 1, NULL, NULL),
(386, 128, '35', '35', NULL, 0, NULL, NULL),
(387, 128, '40', '40', NULL, 1, NULL, NULL),
(388, 128, '45', '45', NULL, 0, NULL, NULL),
(389, 129, '32', '32', NULL, 0, NULL, NULL),
(390, 129, '42', '42', NULL, 1, NULL, NULL),
(391, 129, '52', '52', NULL, 0, NULL, NULL),
(392, 130, '20', '20', NULL, 0, NULL, NULL),
(393, 130, '24', '24', NULL, 1, NULL, NULL),
(394, 130, '28', '28', NULL, 0, NULL, NULL),
(395, 131, '20', '20', NULL, 0, NULL, NULL),
(396, 131, '24', '24', NULL, 1, NULL, NULL),
(397, 131, '28', '28', NULL, 0, NULL, NULL),
(398, 132, '9', '9', NULL, 0, NULL, NULL),
(399, 132, '18', '18', NULL, 0, NULL, NULL),
(400, 132, '24', '24', NULL, 1, NULL, NULL),
(401, 133, '9', '9', NULL, 0, NULL, NULL),
(402, 133, '18', '18', NULL, 0, NULL, NULL),
(403, 133, '24', '24', NULL, 1, NULL, NULL),
(404, 134, '(5 x 2) x 4 = 10 x 4', '(5 x 2) x 4 = 10 x 4', NULL, 0, NULL, NULL),
(405, 134, '5 x (2 x 4) = 5 x 8', '5 x (2 x 4) = 5 x 8', NULL, 1, NULL, NULL),
(406, 134, 'Both are equally easy', 'Parehong madali', NULL, 0, NULL, NULL),
(407, 135, '3 x 10 = 30', '3 x 10 = 30', NULL, 1, NULL, NULL),
(408, 135, '3 x 2 = 6', '3 x 2 = 6', NULL, 0, NULL, NULL),
(409, 135, '10 + 2 = 12', '10 + 2 = 12', NULL, 0, NULL, NULL),
(410, 136, '3', '3', NULL, 0, NULL, NULL),
(411, 136, '4', '4', NULL, 1, NULL, NULL),
(412, 136, '6', '6', NULL, 0, NULL, NULL),
(413, 137, '2', '2', NULL, 0, NULL, NULL),
(414, 137, '3', '3', NULL, 1, NULL, NULL),
(415, 137, '4', '4', NULL, 0, NULL, NULL),
(416, 138, '2', '2', NULL, 0, NULL, NULL),
(417, 138, '3', '3', NULL, 1, NULL, NULL),
(418, 138, '5', '5', NULL, 0, NULL, NULL),
(419, 139, '3', '3', NULL, 0, NULL, NULL),
(420, 139, '4', '4', NULL, 0, NULL, NULL),
(421, 139, '5', '5', NULL, 1, NULL, NULL),
(422, 140, '6', '6', NULL, 1, NULL, NULL),
(423, 140, '7', '7', NULL, 0, NULL, NULL),
(424, 140, '9', '9', NULL, 0, NULL, NULL),
(425, 141, '3', '3', NULL, 0, NULL, NULL),
(426, 141, '4', '4', NULL, 1, NULL, NULL),
(427, 141, '5', '5', NULL, 0, NULL, NULL),
(428, 142, '6', '6', NULL, 0, NULL, NULL),
(429, 142, '7', '7', NULL, 1, NULL, NULL),
(430, 142, '8', '8', NULL, 0, NULL, NULL),
(431, 143, '3', '3', NULL, 0, NULL, NULL),
(432, 143, '4', '4', NULL, 1, NULL, NULL),
(433, 143, '5', '5', NULL, 0, NULL, NULL),
(434, 144, '2', '2', NULL, 0, NULL, NULL),
(435, 144, '3', '3', NULL, 1, NULL, NULL),
(436, 144, '4', '4', NULL, 0, NULL, NULL),
(437, 145, '4', '4', NULL, 0, NULL, NULL),
(438, 145, '5', '5', NULL, 1, NULL, NULL),
(439, 145, '6', '6', NULL, 0, NULL, NULL),
(440, 146, '3', '3', NULL, 0, NULL, NULL),
(441, 146, '4', '4', NULL, 1, NULL, NULL),
(442, 146, '5', '5', NULL, 0, NULL, NULL),
(443, 147, '1', '1', NULL, 0, NULL, NULL),
(444, 147, '2', '2', NULL, 1, NULL, NULL),
(445, 147, '3', '3', NULL, 0, NULL, NULL),
(446, 148, '1', '1', NULL, 0, NULL, NULL),
(447, 148, '2', '2', NULL, 1, NULL, NULL),
(448, 148, '3', '3', NULL, 0, NULL, NULL),
(449, 149, '1', '1', NULL, 0, NULL, NULL),
(450, 149, '2', '2', NULL, 1, NULL, NULL),
(451, 149, '3', '3', NULL, 0, NULL, NULL),
(452, 150, '1', '1', NULL, 0, NULL, NULL),
(453, 150, '2', '2', NULL, 1, NULL, NULL),
(454, 150, '3', '3', NULL, 0, NULL, NULL),
(455, 151, '1', '1', NULL, 0, NULL, NULL),
(456, 151, '2', '2', NULL, 1, NULL, NULL),
(457, 151, '5', '5', NULL, 0, NULL, NULL),
(458, 152, '1', '1', NULL, 0, NULL, NULL),
(459, 152, '2', '2', NULL, 1, NULL, NULL),
(460, 152, '3', '3', NULL, 0, NULL, NULL),
(461, 153, '+', '+', NULL, 0, NULL, NULL),
(462, 153, '-', '-', NULL, 0, NULL, NULL),
(463, 153, '÷', '÷', NULL, 1, NULL, NULL),
(464, 154, '2 times', '2 beses', NULL, 0, NULL, NULL),
(465, 154, '3 times', '3 beses', NULL, 1, NULL, NULL),
(466, 154, '4 times', '4 beses', NULL, 0, NULL, NULL),
(467, 155, '4 times', '4 beses', NULL, 0, NULL, NULL),
(468, 155, '5 times', '5 beses', NULL, 0, NULL, NULL),
(469, 155, '6 times', '6 beses', NULL, 1, NULL, NULL),
(470, 156, '5', '5', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(471, 156, '3', '3', NULL, 1, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(472, 156, '3/5', '3/5', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(473, 157, '1/8', '1/8', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(474, 157, '8', '8', NULL, 1, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(475, 157, '1', '1', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(476, 158, '1/6', '1/6', NULL, 1, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(477, 158, '5/6', '5/6', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(478, 158, '6/1', '6/1', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(479, 159, '3/2', '3/2', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(480, 159, '2/3', '2/3', NULL, 1, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(481, 159, '2/6', '2/6', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(482, 160, '1/4', '1/4', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(483, 160, '1/3', '1/3', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(484, 160, '1/2', '1/2', NULL, 1, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(485, 161, 'Half', 'Half', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(486, 161, 'Fourth', 'Fourth', NULL, 1, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(487, 161, 'Third', 'Third', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(488, 162, '1/8', '1/8', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(489, 162, '8/1', '8/1', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(490, 162, '8/8', '8/8', NULL, 1, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(491, 163, '1/2', '1/2', NULL, 1, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(492, 163, '1/4', '1/4', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(493, 163, '1/8', '1/8', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(494, 164, '10', '10', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(495, 164, '3', '3', NULL, 1, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(496, 164, '7', '7', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(497, 165, '2', '2', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(498, 165, '7', '7', NULL, 1, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(499, 165, '2/7', '2/7', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(500, 166, '4/4', '4/4', NULL, 1, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(501, 166, '1/4', '1/4', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(502, 166, '4/1', '4/1', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(503, 167, '1/4', '1/4', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(504, 167, '3/4', '3/4', NULL, 1, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(505, 167, '4/4', '4/4', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(506, 168, '1/6', '1/6', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(507, 168, '5/6', '5/6', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(508, 168, '6/6', '6/6', NULL, 1, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(509, 169, '1', '1', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(510, 169, '5', '5', NULL, 1, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(511, 169, '3', '3', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(512, 170, '3 pieces', '3 piraso', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(513, 170, '5 pieces', '5 piraso', NULL, 0, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(514, 170, '8 pieces', '8 piraso', NULL, 1, '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(515, 171, '1/2', '1/2', NULL, 0, NULL, NULL),
(516, 171, '1/5', '1/5', NULL, 0, NULL, NULL),
(517, 171, '1/10', '1/10', NULL, 1, NULL, NULL),
(518, 172, 'Numerator', 'Numerator', NULL, 0, NULL, NULL),
(519, 172, 'Denominator', 'Denominator', NULL, 1, NULL, NULL),
(520, 172, 'Whole', 'Buo', NULL, 0, NULL, NULL),
(521, 173, '2/6', '2/6', NULL, 0, NULL, NULL),
(522, 173, '4/6', '4/6', NULL, 1, NULL, NULL),
(523, 173, '6/6', '6/6', NULL, 0, NULL, NULL),
(524, 174, '3', '3', NULL, 1, NULL, NULL),
(525, 174, '8', '8', NULL, 0, NULL, NULL),
(526, 174, '5', '5', NULL, 0, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `grade_levels`
--

CREATE TABLE `grade_levels` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `grade_levels`
--

INSERT INTO `grade_levels` (`id`, `name`, `created_at`, `updated_at`) VALUES
(1, 'Grade 1', '2025-08-03 13:15:30', '2025-08-03 13:15:30'),
(2, 'Grade 2', '2025-08-03 13:15:30', '2025-08-03 13:15:30'),
(3, 'Grade 3', '2025-08-03 13:15:30', '2025-08-03 13:15:30');

-- --------------------------------------------------------

--
-- Table structure for table `instruction_progress`
--

CREATE TABLE `instruction_progress` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `student_id` bigint(20) UNSIGNED NOT NULL,
  `lesson_id` bigint(20) UNSIGNED NOT NULL,
  `scene_index` int(10) UNSIGNED NOT NULL,
  `block_index` int(10) UNSIGNED NOT NULL,
  `line_index` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `lessons`
--

CREATE TABLE `lessons` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `chapter_id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `lessons`
--

INSERT INTO `lessons` (`id`, `chapter_id`, `title`, `created_at`, `updated_at`) VALUES
(1, 2, '2D Shapes', '2025-09-18 06:36:14', '2025-09-18 06:36:14'),
(2, 2, 'Reading time', '2025-09-22 02:13:51', '2025-09-22 02:13:51'),
(3, 2, 'Pattern', '2025-09-23 22:18:26', '2025-09-23 22:18:26'),
(4, 1, 'Addition Up to twenty', '2025-10-13 22:18:26', '2025-10-13 22:18:26'),
(5, 1, 'Place Value tens and ones', '2025-11-07 22:18:26', '2025-11-07 22:18:26'),
(6, 1, 'Subtraction up to twenty', '2025-12-07 22:18:26', '2025-12-07 22:18:26'),
(7, 1, 'Multiplication intro', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(8, 1, 'Multiplication Intermediate', '0000-00-00 00:00:00', '0000-00-00 00:00:00'),
(9, 1, 'Division intro', NULL, NULL),
(10, 1, 'Fraction intro', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `lesson_progress`
--

CREATE TABLE `lesson_progress` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `student_id` bigint(20) UNSIGNED NOT NULL,
  `lesson_id` bigint(20) UNSIGNED NOT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'not_started',
  `stars_earned` int(11) NOT NULL DEFAULT 0,
  `completed_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2025_07_29_210747_modify_users_table', 2),
(5, '2025_07_29_211942_create_grade_levels_table', 3),
(6, '2025_07_29_212047_create_sections_table', 3),
(7, '2025_07_29_212400_create_students_table', 3),
(8, '2025_07_29_213928_create_teachers_table', 3),
(9, '2025_07_29_223642_create_chapters_table', 4),
(10, '2025_07_29_223745_create_lessons_table', 4),
(11, '2025_07_29_224538_create_lesson_progress_table', 4),
(12, '2025_07_29_225600_create_questions_table', 4),
(13, '2025_07_29_230109_create_choices_table', 4),
(14, '2025_07_29_230547_create_student_assessments_table', 4),
(15, '2025_07_29_231943_create_student_answers_table', 4),
(16, '2025_07_30_231648_add_qr_column_to_students_table', 4),
(17, '2025_09_07_085123_create_quizzes_table', 5),
(18, '2025_09_07_090207_create_question_banks_table', 5),
(19, '2025_09_07_090927_create_quiz_choices_table', 5),
(20, '2025_09_07_091523_create_quiz_questions_table', 5),
(21, '2025_09_07_092846_create_quiz_records_table', 5),
(22, '2025_09_07_094136_create_quiz_answers_table', 6),
(23, '2025_09_16_024057_drop_type_and_order_no_from_lessons_table', 7),
(24, '2025_09_16_051608_add_completed_at_to_lesson_progress_table', 8),
(25, '2025_09_18_160503_update_questions_table_for_bilingual', 9),
(26, '2025_09_18_161301_update_choices_table_for_bilingual', 10),
(27, '2025_10_03_135535_create_instruction_progress_table', 11),
(28, '2025_10_03_150527_update_scene_and_block_columns_in_instruction_progress_table', 12),
(29, '2025_10_11_145208_add_status_to_quizzes', 13),
(30, '2025_10_11_150243_add_time_limit_and_points_to_quiz_questions', 13),
(31, '2025_10_11_150738_add_choice_image_to_quiz_choices', 13),
(32, '2025_10_11_160158_create_quiz_sessions_table', 13),
(33, '2025_10_18_140208_add_grade_level_to_quizzes_table', 14),
(34, '2025_10_18_141824_add_quiz_image_to_quizzes_table', 15),
(35, '2025_10_28_131013_update_quiz_sessions_table', 16),
(36, '2025_10_28_141458_add_quiz_session_id_to_quiz_records_table', 17),
(37, '2025_11_01_052105_add_section_id_to_quiz_sessions_table', 18),
(38, '2025_11_01_052744_add_adviser_id_to_sections_table', 18),
(39, '2025_11_03_033334_add_answer_text_to_quiz_answers_table', 19),
(40, '2025_11_04_050423_add_question_order_to_quiz_records_table', 20),
(41, '2025_11_18_160441_create_audits_table', 21),
(42, '2025_11_23_161741_add_custom_properties_to_audits_table', 22),
(43, '2026_07_20_133007_add_middle_name_to_teachers_table', 23),
(44, '2026_07_20_133105_add_middle_name_to_students_table', 23);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `questions`
--

CREATE TABLE `questions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `lesson_id` bigint(20) UNSIGNED NOT NULL,
  `question_text_en` text NOT NULL,
  `question_text_fil` text DEFAULT NULL,
  `question_image` varchar(255) DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `type` varchar(255) NOT NULL,
  `difficulty` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `questions`
--

INSERT INTO `questions` (`id`, `lesson_id`, `question_text_en`, `question_text_fil`, `question_image`, `is_active`, `type`, `difficulty`, `created_at`, `updated_at`) VALUES
(1, 1, 'A slice of pizza usually looks like what shape?', 'Ang slice ng pizza ay kadalasang anong hugis?', '/images/grade1/lessons/geometryMeasurement/2dShapes/pizza.png', 1, 'multiple_choice', 'easy', '2025-09-18 08:49:36', '2025-09-18 08:49:36'),
(2, 1, 'Your classroom door is usually shaped like a?', 'Ang pintuan ng iyong classroom ay kadalasang anong hugis?', '/images/grade1/lessons/geometryMeasurement/2dShapes/door.png', 1, 'multiple_choice', 'easy', '2025-09-18 08:51:55', '2025-09-18 08:51:55'),
(3, 1, 'A picture frame is usually shaped like?', 'Ang picture frame ay kadalasang anong hugis?', '/images/grade1/lessons/geometryMeasurement/2dShapes/picture-frame.png', 1, 'multiple_choice', 'easy', '2025-09-18 08:54:38', '2025-09-18 08:54:38'),
(4, 1, 'A blackboard in school is usually shaped like a?', 'Ang blackboard ay kadalasang anong hugis?', '/images/grade1/lessons/geometryMeasurement/2dShapes/blackboard.png', 1, 'multiple_choice', 'easy', '2025-09-18 08:56:29', '2025-09-18 08:56:29'),
(5, 1, ' A slice of watermelon is usually cut into what shape?', 'Ang slice ng watermelon ay kadalasang hinihiwa sa anong hugis?', '/images/grade1/lessons/geometryMeasurement/2dShapes/watermelon.png', 1, 'multiple_choice', 'easy', '2025-09-18 08:57:15', '2025-09-18 08:57:15'),
(6, 2, 'What time is it when you wake up in the morning?', 'Anong oras na ito kapag ikaw ay gumigising sa umaga?', '/images/grade1/lessons/geometryMeasurement/time/clock-7-oclock.png', 1, 'multiple_choice', 'easy', '2025-09-22 05:22:29', '2025-09-22 05:22:29'),
(7, 2, 'What time is it when you eat lunch?', 'Anong oras na ito kapag ikaw ay kumakain sa tanghalian?', '/images/grade1/lessons/geometryMeasurement/time/clock-1130-oclock.png', 1, 'multiple_choice', 'easy', '2025-09-22 05:23:27', '2025-09-22 05:23:27'),
(8, 2, 'What time is it at bedtime?', 'Anong oras na ito kapag oras na ng tulog?', '/images/grade1/lessons/geometryMeasurement/time/clock-9-oclock.png', 1, 'multiple_choice', 'easy', '2025-09-22 05:28:20', '2025-09-22 05:28:20'),
(9, 2, 'What time is it when you have a snack in the afternoon?', 'Anong oras na ito kapag ikaw ay nag mimiryenda sa hapon?', '/images/grade1/lessons/geometryMeasurement/time/hour-question3.png', 1, 'multiple_choice', 'easy', '2025-09-22 05:28:38', '2025-09-22 05:28:38'),
(10, 2, 'What time is it when you get ready to go home from school?', 'Anong oras na ito kapag ikaw ay naghahanda na pauwi ng bahay galing sa school?', '/images/grade1/lessons/geometryMeasurement/time/clock-4-oclock.png', 1, 'multiple_choice', 'easy', '2025-09-22 05:28:56', '2025-09-22 05:28:56'),
(11, 3, 'The pizza cuts slice in a shape pattern. What slice shape comes next?', 'Ang pizza ay hinihiwa ng slices na may shape pattern. Ano ang kasunod na hugis ng slice?', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-question1.png', 1, 'multiple_choice', 'easy', '2025-09-24 22:18:26', '2025-09-24 22:18:26'),
(12, 3, 'The sandwiches are cut in different shapes. What shape comes next?', 'Ang mga sandwich ay hinihawa sa iba’t ibang hugis. Ano ang kasunod na hugis?', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-question2.png', 1, 'multiple_choice', 'easy', '2025-09-24 22:18:26', '2025-09-24 22:18:26'),
(13, 3, 'The clocks are designed with different shapes. What shape clock comes next?', 'Ang mga orasan ay may design na iba’t ibang hugis. Ano ang kasunod na hugis ng orasan?', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-question3.png', 1, 'multiple_choice', 'easy', '2025-09-24 22:18:26', '2025-09-24 22:18:26'),
(14, 3, 'The plates are arranged in a shape pattern. What shape comes next?', 'Ang mga plato ay inayos ayon sa shape pattern. Ano ang kasunod na hugis?', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-question4.png', 1, 'multiple_choice', 'easy', '2025-09-24 22:18:26', '2025-09-24 22:18:26'),
(15, 3, 'The buttons are arranged in a shape pattern. What shape comes next?', 'Ang mga butones ay nakaayos sa shape pattern. Ano ang kasunod na hugis?', '/images/grade1/lessons/geometryMeasurement/pattern/pattern-assessment-question5.png', 1, 'multiple_choice', 'easy', '2025-09-24 22:18:26', '2025-09-24 22:18:26'),
(16, 1, 'How many sides does a triangle have?', 'Ilang sides meron ang Tatsulok?', '/images/grade1/lessons/geometryMeasurement/2dShapes/triangle-side.png', 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(17, 1, 'A roof of a house often looks like a: ', 'Ang bubong ng bahay ay madalas na hugis ay?', '/images/grade1/lessons/geometryMeasurement/2dShapes/roof.png', 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(18, 1, 'How many sides does a square have?', 'Ilang sides meron ang parisukat?', '/images/grade1/lessons/geometryMeasurement/2dShapes/square-side.png', 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(19, 1, 'All the sides of a square are:\r\n', 'Lahat ng sides ng Square ay:', '/images/grade1/lessons/geometryMeasurement/2dShapes/square-side.png', 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(20, 1, 'Which shape looks like a dice?', 'Aling hugis ang mukhang dice?', '/images/grade1/lessons/geometryMeasurement/2dShapes/dice.png', 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(21, 1, 'Which shape can be used as a chessboard box?', 'Aling hugis ang pwedeng gamitin bilang chessboard box?', '/images/grade1/lessons/geometryMeasurement/2dShapes/chessboard.png', 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(22, 1, 'How many sides does a rectangle have?', 'Ilang sides meron ang rectangle?', '/images/grade1/lessons/geometryMeasurement/2dShapes/rectangle-side.png', 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(23, 1, 'Which shape looks like a window?', 'Anong hugis ang mukhang bintana?', '/images/grade1/lessons/geometryMeasurement/2dShapes/window.png', 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(24, 1, 'Which shape has fewer sides than a square?', 'Anong hugis ang mas may maunting sides o sulok kaysa sa square?', NULL, 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(25, 1, 'Which shape has 2 long sides and 2 short sides?', 'Anong hugis ang may 2 mahabang sides at 2 maikling sides?', NULL, 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(26, 2, 'What do we call the short hand on the clock?', 'Ano ang tawag natin sa maikling kamay ng orasan?', '/images/grade1/lessons/geometryMeasurement/time/clock-highlight-short-hand.png', 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(27, 2, 'What do we call the long hand on the clock?', 'Ano ang tawag natin sa mahabang kamay ng orasan?', '/images/grade1/lessons/geometryMeasurement/time/clock-long-hand.png', 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(28, 2, 'How many numbers are on the clock?', 'Ilan ang number ang nasa orasan?', '/images/grade1/lessons/geometryMeasurement/time/clock-highlight-number.png', 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(29, 2, 'If the clock shows the long hand on 6, how many minutes is that?', 'Kung ang mahabang kamay ng orasan ay nasa 6, ilang minuto iyon?', '/images/grade1/lessons/geometryMeasurement/time/clock-30mins.png', 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(30, 2, 'If the clock shows the long hand on 3, how many minutes is that?', 'Kung ang mahabang kamay ng orasan ay nasa 3, ilang minutes iyon?', '/images/grade1/lessons/geometryMeasurement/time/clock-15mins.png', 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(31, 2, 'If the clock shows the short hand on 7 and the long hand on 3, what time is it?', 'Kung ang maikling kamay ng orasan ay nasa 7 at ang mahaba ay nasa 3, anong oras ito?', '/images/grade1/lessons/geometryMeasurement/time/clock-715-oclock.png', 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(32, 2, 'You wake up at 7:30. Where is the long hand?', 'Nagising ka ng 7:30. Nasaan ang mahabang kamay sa orasan?', '/images/grade1/lessons/geometryMeasurement/time/clock-730-oclock-text.png', 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(33, 2, 'It is 9:00. Where is the long hand? ', 'Kapag 9:00 na, nasaan ang mahabang kamay ng orasan?', '/images/grade1/lessons/geometryMeasurement/time/hour-question2-choice1.png', 1, 'multiple_choice', 'easy', '2025-09-28 22:18:26', '2025-09-28 22:18:26'),
(34, 4, '8 + 3 = ?', '8 + 3 = ?', NULL, 1, 'multiple_choice', 'easy', '2025-10-14 23:58:54', '2025-10-14 23:58:54'),
(35, 4, '9 + 4 = ?', '9 + 4 = ?', NULL, 1, 'multiple_choice', 'easy', '2025-10-14 23:58:54', '2025-10-14 23:58:54'),
(36, 4, '7 + 5 = ?', '7 + 5 = ?', NULL, 1, 'multiple_choice', 'easy', '2025-10-14 23:58:54', '2025-10-14 23:58:54'),
(37, 4, '8 + 6 = ?', '8 + 6 = ?', NULL, 1, 'multiple_choice', 'easy', '2025-10-14 23:58:54', '2025-10-14 23:58:54'),
(38, 4, '9 + 7 = ?', '9 + 7 = ?', NULL, 1, 'multiple_choice', 'easy', '2025-10-14 23:58:54', '2025-10-14 23:58:54'),
(39, 4, '8 + ? = 11', '8 + ? = 11', NULL, 1, 'multiple_choice', 'easy', '2025-10-15 00:02:25', '2025-10-15 00:02:25'),
(40, 4, '9 + ? = 13', '9 + ? = 13', NULL, 1, 'multiple_choice', 'easy', '2025-10-15 00:02:25', '2025-10-15 00:02:25'),
(41, 4, '7 + ? = 12', '7 + ? = 12', NULL, 1, 'multiple_choice', 'easy', '2025-10-15 00:02:25', '2025-10-15 00:02:25'),
(42, 4, '8 + ? = 14', '8 + ? = 14', NULL, 1, 'multiple_choice', 'easy', '2025-10-15 00:02:25', '2025-10-15 00:02:25'),
(43, 4, '9 + ? = 16', '9 + ? = 16', NULL, 1, 'multiple_choice', 'easy', '2025-10-15 00:02:25', '2025-10-15 00:02:25'),
(44, 4, '? + 3 = 11', '? + 3 = 11', NULL, 1, 'multiple_choice', 'easy', '2025-10-15 00:03:58', '2025-10-15 00:03:58'),
(45, 4, '? + 4 = 13', '? + 4 = 13', NULL, 1, 'multiple_choice', 'easy', '2025-10-15 00:03:58', '2025-10-15 00:03:58'),
(46, 4, '? + 5 = 12', '? + 5 = 12', NULL, 1, 'multiple_choice', 'easy', '2025-10-15 00:03:58', '2025-10-15 00:03:58'),
(47, 4, '? + 6 = 14', '? + 6 = 14', NULL, 1, 'multiple_choice', 'easy', '2025-10-15 00:03:58', '2025-10-15 00:03:58'),
(48, 4, '? + 7 = 16', '? + 7 = 16', NULL, 1, 'multiple_choice', 'easy', '2025-10-15 00:03:58', '2025-10-15 00:03:58'),
(49, 4, '6 + ? = 13', '6 + ? = 13', NULL, 1, 'multiple_choice', 'easy', '2025-10-15 00:04:51', '2025-10-15 00:04:51'),
(50, 4, '5 + ? = 14', '5 + ? = 14', NULL, 1, 'multiple_choice', 'easy', '2025-10-15 00:04:51', '2025-10-15 00:04:51'),
(51, 4, '7 + ? = 15', '7 + ? = 15', NULL, 1, 'multiple_choice', 'easy', '2025-10-15 00:04:51', '2025-10-15 00:04:51'),
(52, 4, '6 + ? = 15', '6 + ? = 15', NULL, 1, 'multiple_choice', 'easy', '2025-10-15 00:04:51', '2025-10-15 00:04:51'),
(53, 4, '8 + ? = 17', '8 + ? = 17', NULL, 1, 'multiple_choice', 'easy', '2025-10-15 00:04:51', '2025-10-15 00:04:51'),
(54, 5, 'What is the value of the 8 in number 82?', 'Ano ang value ng 8 sa number 82?', NULL, 1, 'multiple_choice', 'hard', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(55, 5, 'How many tens are in the number 47?', 'Ilang tens ang meron ang number 47?', NULL, 1, 'multiple_choice', 'hard', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(56, 5, 'How many ones are in the number 63?', 'Ilan ang ones ang meron sa number 63?', NULL, 1, 'multiple_choice', 'easy', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(57, 5, 'What is the value of the 5 in number 35?', 'Ano ang value ng 5 sa number 35?', NULL, 1, 'multiple_choice', 'hard', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(58, 5, 'Which digit is in the tens place in 29?', 'Anong digit ang nasa tens place sa number 29?', NULL, 1, 'multiple_choice', 'hard', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(59, 5, 'If you see 4 tens blocks and 7 ones blocks, what number is that?', 'Kapag nakita mo ang 4 tens blocks and 7 ones blocks, anong number iyon?', NULL, 1, 'multiple_choice', 'hard', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(60, 5, 'How many tens blocks would you need to make number 70?', 'Ilang ten blocks ang kailangan mo para makabuo ng number 70?', NULL, 1, 'multiple_choice', 'easy', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(61, 5, 'If you have 24 ones blocks, how many tens blocks can you make?', 'Kung may 24 ones blocks ka, ilang tens blocks ang iyong mabubuo?', NULL, 1, 'multiple_choice', 'hard', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(62, 5, 'What number has 6 tens and 0 ones?', 'Anong number ang merong 6 tens at 0 ones?', NULL, 1, 'multiple_choice', 'hard', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(63, 5, 'What number has 2 tens and 9 ones?', 'Anong number ang meron 2 tens and 9 ones?', NULL, 1, 'multiple_choice', 'easy', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(64, 5, 'Complete this: 4 tens + 5 ones = ___', 'Kumpletuhin ito: 4 tens + 5 ones = ___', NULL, 1, 'multiple_choice', 'hard', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(65, 5, 'Complete this: ___ tens + 3 ones = 73', 'Kumpletuhin ito: ___ tens + 3 ones = 73', NULL, 1, 'multiple_choice', 'hard', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(66, 5, 'Complete this: 8 tens + ___ ones = 87', 'Kumpletuhin ito: 8 tens + ___ ones = 87', NULL, 1, 'multiple_choice', 'hard', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(67, 5, 'Which number is between 40 and 50?', 'Anong number ang nasa pagitan ng 40 and 50?', NULL, 1, 'multiple_choice', 'easy', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(68, 5, 'Which number is the same as 4 tens?', 'Anong number ang pareho sa 4 tens?', NULL, 1, 'multiple_choice', 'hard', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(69, 5, 'Which number has 5 ones?', 'Anong number ang merong 5 ones?', NULL, 1, 'multiple_choice', 'hard', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(70, 5, 'Which number has more tens: 34 or 29?', 'Anong number ang mas may maraming tens: 34 or 29?', NULL, 1, 'multiple_choice', 'easy', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(71, 5, 'Which number has exactly 4 tens?', 'Anong number ang merong sakto na 4 tens? ', NULL, 1, 'multiple_choice', 'easy', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(72, 5, 'What number comes right after 3 tens and 9 ones?', 'Anong number ang susunod sa 3 tens at 9 ones?', NULL, 1, 'multiple_choice', 'hard', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(73, 5, 'What number comes right before 6 tens?', 'Anong number ang bago mag 6 tens?', NULL, 1, 'multiple_choice', 'hard', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(74, 5, 'What number equals 3 tens plus 6 ones?', 'Anong number ang katumbas ng 3 tens plus 6 ones?', NULL, 1, 'multiple_choice', 'hard', '2025-11-10 22:18:26', '2025-11-10 22:18:26'),
(75, 6, 'What is 5 - 2?', 'Ano ang sagot sa 5-2?', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(76, 6, 'What is 7 - 3?', 'Anong sagot sa 7 - 3?', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(77, 6, 'What is 9 - 4?', 'Anong sagot sa 9 - 4?', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(78, 6, 'What is 8 - 1?', 'Anong sagot sa 8 - 1?', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(79, 6, 'What is 6 - 0?', 'Anong sagot sa 6 - 0?', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(80, 6, 'What is 10 - 5?', 'Anong sagot sa 10 - 5?', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(81, 6, 'What is the missing number: 6 - ? = 3', 'Ano ang nawawalang number: 6 - ? = 3', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(82, 6, 'What is the missing number: 8 - ? = 2', 'Ano ang nawawalang number: 8 - ? = 2', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(83, 6, 'What is the missing number: ? - 3 = 4', 'Ano ang nawawalang number: ? - 3 = 4', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(84, 6, 'What is the missing number: ? - 2 = 5', 'Ano ang nawawalang number: ? - 2 = 5', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(85, 6, 'If you have 8 apples and eat 3, how many are left?', 'Kung mayroon kang 8 apples at kinain mo ang 3, ilan ang natira?', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(86, 6, 'If you have 10 cookies and give away 6, how many do you keep?', 'Kung mayroon kang 10 cookies at binigay mo ang 6, ilan na lang ang nasa iyo?', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(87, 6, 'Which subtraction sentence matches: Start with 7, take away 4, leaves 3?', 'Ano ang subtraction sentence ang kapares nito: Nag start sa 7, inalis ang 4, may natirang 3?', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(88, 6, 'What is 4 - 4?', 'Anong sagot sa 4 - 4?', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(89, 6, 'What is 10 - 10?', 'Ano ang sagot sa 10 - 10?', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(90, 6, 'What is 7 - 6?', 'Ano ang sagot sa 7 - 6?', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(91, 6, 'What is 5 - 5?', 'Ano ang sagot sa 5 - 5?', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(92, 6, 'What is the missing number: 9 - ? = 2', 'Anong number ang nawawala: 9 - ? = 2', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(93, 6, 'What is the missing number: 7 - ? = 1', 'Anong number ang nawawala: 7 - ? = 1', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(94, 6, 'What is the missing number: ? - 2 = 6', 'Anong number ang nawawala: ? - 2 = 6', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(95, 6, 'What is the missing number: ? - 4 = 3', 'Anong number ang nawawala: ? - 4 = 3', NULL, 1, 'multiple_choice', 'easy', '2025-12-10 22:18:26', '2025-12-10 22:18:26'),
(96, 7, 'What is 2 × 3?', 'Anong sagot sa 2 x 3?', NULL, 1, 'multiple_choice', 'easy', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(97, 7, 'What is 4 × 2?', 'Anong sagot sa 4 x 2?', NULL, 1, 'multiple_choice', 'easy', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(98, 7, 'What is 3 × 4?', 'Anong sagot sa 3 x 4?', NULL, 1, 'multiple_choice', 'easy', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(99, 7, 'What is 5 × 1?', 'Anong sagot sa 5 x 1?', NULL, 1, 'multiple_choice', 'easy', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(100, 7, 'What is 2 × 5?', 'Anong sagot sa 2 x 5?', NULL, 1, 'multiple_choice', 'easy', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(101, 7, 'What is 6 × 0?', 'Anong sagot sa 6 x 0?', NULL, 1, 'multiple_choice', 'easy', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(102, 7, 'What is 0 × 8?', 'Anong sagot sa 0 x 8?', NULL, 1, 'multiple_choice', 'easy', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(103, 7, 'What is 9 × 0?', 'Anong sagot sa 9 x 0?', NULL, 1, 'multiple_choice', 'easy', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(104, 7, 'What is 0 × 0?', 'Anong sagot sa 0 x 0?', NULL, 1, 'multiple_choice', 'easy', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(105, 7, 'What is 7 × 0?', 'Anong sagot sa 7 x 0?', NULL, 1, 'multiple_choice', 'easy', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(106, 7, 'If 3 × 5 = 15, what is 5 × 3?', 'Kung ang 3 x 15 = 15, ano naman ang 5 x 3?', NULL, 1, 'multiple_choice', 'hard', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(107, 7, 'If 4 × 2 = 8, what is 2 × 4?', 'Kung ang 4 x 2 = 8, ano naman ang 2 x 4?', NULL, 1, 'multiple_choice', 'easy', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(108, 7, 'If 6 × 3 = 18, what is 3 × 6?', 'Kung ang 6 x 3 = 18, ano naman ang 3 x 6?', NULL, 1, 'multiple_choice', 'easy', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(109, 7, 'If 5 × 4 = 20, what is 4 × 5?', 'Kung ang 5 x 4 = 20, ano naman ang 4 x 5?', NULL, 1, 'multiple_choice', 'hard', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(110, 7, 'If 7 × 2 = 14, what is 2 × 7?', 'Kung ang 7 x 2 = 14, ano naman ang 2 x 7?', NULL, 1, 'multiple_choice', 'easy', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(111, 7, 'Which shows 3 groups of 4?', 'Ano ang nagpapakita ng 3 group ng 4?', NULL, 1, 'multiple_choice', 'easy', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(112, 7, 'Which multiplication matches 2 + 2 + 2 + 2?', 'Anong multiplication ang kapareho ng 2 + 2 + 2 + 2?', NULL, 1, 'multiple_choice', 'easy', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(113, 7, 'Which shows the Zero Property?', 'Alin ang nagpapakita ng Zero Property', NULL, 1, 'multiple_choice', 'easy', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(114, 7, 'Which shows the Commutative Property?', 'Alin ang nagpapakita ng Commutative Property?', NULL, 1, 'multiple_choice', 'hard', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(115, 7, 'If you have 4 empty trays, how many cookies do you have?', 'Kung mayroon kang 4 na walang laman na tray, ilang cookies ang mayroon ka?', NULL, 1, 'multiple_choice', 'hard', '2025-11-15 22:18:26', '2025-11-15 22:18:26'),
(116, 8, 'What is 3 x 4?', 'Anong sagot sa 3 x 4?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:16:27', '2025-11-17 20:16:27'),
(117, 8, 'If 4 x 3 = 12, what is 3 x 4?', 'Kung 4 x 3 = 12, ano ang 3 x 4?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:18:04', '2025-11-17 20:18:04'),
(118, 8, 'If 5 x 2 = 10, what is 2 x 5?', 'Kung ang 5 x 2 = 10, ano naman ang 2 x 5?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:18:58', '2025-11-17 20:18:58'),
(119, 8, 'Using the distributive property, what is 3 x 12?', 'Gamit ang distributive property, ano ang 3 x 12?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:19:35', '2025-11-17 20:19:35'),
(120, 8, 'Using the distributive property, what is 4 x 11?', 'Gamit ang distributive property, ano ang 4 x 11?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:19:45', '2025-11-17 20:19:45'),
(121, 8, 'What is (2 x 3) x 4?', 'Ano ang sagot sa (2 x 3) x 4?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:19:59', '2025-11-17 20:19:59'),
(122, 8, 'What is 2 x (3 x 4)?', 'Ano ang sagot sa 2 x (3 x 4)?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:20:11', '2025-11-17 20:20:11'),
(123, 8, 'What is (3 x 2) x 5?', 'Ano ang (3 x 2) x 5?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:20:22', '2025-11-17 20:20:22'),
(124, 8, 'What is 3 x (2 x 5)?', 'Ano ang 3 x (2 x 5)?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:20:29', '2025-11-17 20:20:29'),
(125, 8, 'Which shows the commutative property?', 'Alin ang nagpapakita ng commutative property?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:20:36', '2025-11-17 20:20:36'),
(126, 8, 'Which shows the associative property?', 'Alin ang nagpapakita ng associative property?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:20:44', '2025-11-17 20:20:44'),
(127, 8, 'Which shows the distributive property?', 'Alin ang nagpapakita ng distributive property?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:20:56', '2025-11-17 20:20:56'),
(128, 8, 'Using distributive property, what is 5 x 8?', 'Gamit ang distributive property, ano ang 5 x 8?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:21:07', '2025-11-17 20:21:07'),
(129, 8, 'Using distributive property, what is 3 x 14?', 'Gamit ang distributive property, ano ang 3 x 14?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:21:54', '2025-11-17 20:21:54'),
(130, 8, 'What is 6 x 4?', 'Ano ang sagot sa 6 x 4?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:22:03', '2025-11-17 20:22:03'),
(131, 8, 'If 6 x 4 = 24, what is 4 x 6?', 'Kung ang 6 x 4 = 24, ano naman ang 4 x 6?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:22:10', '2025-11-17 20:22:10'),
(132, 8, 'What is (2 x 4) x 3?', 'Ano ang sagot sa (2 x 4) x 3?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:22:21', '2025-11-17 20:22:21'),
(133, 8, 'What is 2 x (4 x 3)?', 'Ano ang sagot sa 2 x (4 x 3)?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:22:34', '2025-11-17 20:22:34'),
(134, 8, 'Which grouping is easier for 5 x 2 x 4?', 'Aling grouping ang mas madali para sa 5 x 2 x 4?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:22:41', '2025-11-17 20:22:41'),
(135, 8, 'If you split 12 as 10 + 2 for 3 x 12, what would you calculate first?', 'Kung hinati mo ang 12 sa 10 + 2 para sa 3 x 12, ano ang uunahin mong tutuusin?', NULL, 1, 'multiple_choice', 'hard', '2025-11-17 20:23:27', '2025-11-17 20:23:27'),
(136, 9, 'What is 8 ÷ 2?', 'Ano ang sagot sa 8 ÷ 2?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:24:17', '2025-11-21 23:24:17'),
(137, 9, 'What is 12 ÷ 4?', 'Ano ang sagot sa 12 ÷ 4?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:24:35', '2025-11-21 23:24:35'),
(138, 9, 'What is 15 ÷ 5?', 'Ano ang sagot sa 15 ÷ 5?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:24:57', '2025-11-21 23:24:57'),
(139, 9, 'What is 10 ÷ 2?', 'Ano ang sagot sa 10 ÷ 2?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:25:26', '2025-11-21 23:25:26'),
(140, 9, 'What is 18 ÷ 3?', 'Ano ang sagot sa 18 ÷ 3?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:27:20', '2025-11-21 23:27:20'),
(141, 9, 'What is 16 ÷ 4?', 'Ano ang sagot sa 16 ÷ 4?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:27:38', '2025-11-21 23:27:38'),
(142, 9, 'What is 14 ÷ 2?', 'Ano ang sagot sa 14 ÷ 2?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:27:57', '2025-11-21 23:27:57'),
(143, 9, 'What is 20 ÷ 5?', 'Ano ang sagot sa 20 ÷ 5?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:28:18', '2025-11-21 23:28:18'),
(144, 9, 'What is 9 ÷ 3?', 'Ano ang sagot sa 9 ÷ 3?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:29:02', '2025-11-21 23:29:02'),
(145, 9, 'What is 25 ÷ 5?', 'Ano ang sagot sa 25 ÷ 5?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:29:24', '2025-11-21 23:29:24'),
(146, 9, 'What is 12 ÷ 3?', 'Ano ang sagot sa 12 ÷ 3?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:30:09', '2025-11-21 23:30:09'),
(147, 9, 'What is 2 ÷ 1?', 'Ano ang sagot sa 2 ÷ 1?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:42:16', '2025-11-21 23:42:16'),
(148, 9, 'What is 4 ÷ 2?', 'Ano ang sagot sa 4 ÷ 2?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:42:42', '2025-11-21 23:42:42'),
(149, 9, 'What is 6 ÷ 3?', 'Ano ang sagot sa 6 ÷ 3?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:43:13', '2025-11-21 23:43:13'),
(150, 9, 'What is 8 ÷ 4?', 'Ano ang sagot sa 8 ÷ 4?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:43:39', '2025-11-21 23:43:39'),
(151, 9, 'What is 10 ÷ 5?', 'Ano ang sagot sa 10 ÷ 5?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:44:04', '2025-11-21 23:44:04'),
(152, 9, 'What is 12 ÷ 6?', 'Ano ang sagot sa 12 ÷ 6?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:44:42', '2025-11-21 23:44:42'),
(153, 9, 'Which symbol do we use for division?', 'Anong symbol ang ginagamit para sa division?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:49:36', '2025-11-21 23:49:36'),
(154, 9, 'How many times can you subtract 4 from 12 until you reach zero?', 'Ilang beses mo maibabawas ang 4 mula sa 12 hanggang umabot sa zero?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:50:11', '2025-11-21 23:50:11'),
(155, 9, 'Start with 18. Subtract 3 repeatedly. How many times do you subtract to get to 0?', 'Simulan sa 18. Bawasan ng 3 nang paulit-ulit. Ilang beses kailangan bawasan para umabot sa 0?', NULL, 1, 'multiple_choice', 'hard', '2025-11-21 23:50:44', '2025-11-21 23:50:44'),
(156, 10, 'In the fraction 3/5, which number is the numerator?', 'Sa fraction na 3/5, alin ang numerator?', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(157, 10, 'A pizza is cut into 8 equal slices. The whole pizza is the \"whole.\" What is the denominator of the fraction for one slice?', 'Ang pizza ay hinati sa 8 a pantay na piraso. Ang buong pizza ay \"buo.\" Ano ang denominator ng fraction para sa isang slice?', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(158, 10, 'A pizza is cut into 6 equal slices. You eat 1 slice. What fraction of the pizza did you eat?', 'Ang pizza ay hinati sa 6 pantay na piraso. Kumain ka ng 1 slice. Anong fraction ng pizza ang kinain mo?', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(159, 10, 'You have a fraction where the numerator is 2 and the denominator is 3. How do you write it?', 'May fraction ka na ang numerator ay 2 at denominator ay 3. Paano mo ito isusulat?', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(160, 10, 'Which fraction means \"one half\"?', 'Aling fraction ang ibig sabihin ay \"one half\"?', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(161, 10, 'If a whole is divided into 4 equal parts, each part is called a...', 'Kung ang isang buo ay hinati sa 4 pantay na bahagi, bawat bahagi ay tinatawag na...', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(162, 10, 'You have a candy bar divided into 8 pieces. You have 8 pieces. What fraction of the candy bar do you have?', 'May candy bar ka na hinati sa 8 piraso. Mayroon kang 8 piraso. Anong fraction ng candy bar ang meron ka?', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(163, 10, 'Which fraction is larger?', 'Aling fraction ang mas malaki?', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(164, 10, 'A cake is cut into 10 equal slices. If you take 3 slices, what is the numerator of the fraction that represents the slices you took?', 'Ang cake ay hinati sa 10 pantay na slice. Kung kukuha ka ng 3 slice, ano ang numerator ng fraction ng slice na kinuha mo?', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(165, 10, 'What is the denominator in the fraction 2/7?', 'Ano ang denominator sa fraction na 2/7?', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(166, 10, 'Which of these fractions is equal to one whole?', 'Alin sa mga fraction na ito ang katumbas ng one whole?', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(167, 10, 'Your sandwich is cut into 4 equal pieces. You are very hungry and eat 3 of them. What fraction of the sandwich did you eat?', 'Ang iyong sandwich ay hinati sa 4 pantay na bahagi. Gutom ka at kumain ng 3 sa mga ito. Anong fraction ng sandwich ang kinain mo?', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(168, 10, 'A pie is cut into 6 equal slices. If you eat every single slice, what fraction of the pie did you eat?', 'Ang pie ay hinati sa 6 na pantay na slice. Kung kakainin mo ang lahat ng slice, anong fraction ng pie ang kinain mo?', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(169, 10, 'A whole pie is divided into 5 equal pieces. What is the denominator for any fraction describing the pieces?', 'Ang buong pie ay hinati sa 5 pantay na bahagi. Ano ang denominator ng fraction para sa bawat bahagi?', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(170, 10, 'You have 3/8 of a pizza. How many pieces is the whole pizza divided into?', 'Mayroon kang 3/8 ng pizza. Ilang piraso ang hinati sa buong pizza?', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(171, 10, 'Which fraction shows the smallest part?', 'Aling fraction ang nagpapakita ng pinakamaliit na bahagi?', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(172, 10, 'In the fraction 1/9, the number 9 is the...', 'Sa fraction na 1/9, ang numerong 9 ay ang...', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(173, 10, 'A chocolate bar is broken into 6 equal rectangles. You eat 2 of them. What fraction of the bar is left?', 'Ang chocolate bar ay hinati sa 6 pantay na rectangles. Kumain ka ng 2. Anong fraction ng bar ang natira?', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14'),
(174, 10, 'What is the numerator in 3/8 fraction?', 'Ano ang numerator sa 3/8 na fraction?', NULL, 1, 'multiple_choice', 'hard', '2025-11-25 01:12:14', '2025-11-25 01:12:14');

-- --------------------------------------------------------

--
-- Table structure for table `question_banks`
--

CREATE TABLE `question_banks` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `created_by` bigint(20) UNSIGNED NOT NULL,
  `question_text` varchar(255) DEFAULT NULL,
  `question_image` varchar(255) DEFAULT NULL,
  `type` varchar(255) NOT NULL,
  `tags` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `quizzes`
--

CREATE TABLE `quizzes` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `created_by` bigint(20) UNSIGNED NOT NULL,
  `grade_level_id` bigint(20) UNSIGNED DEFAULT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'draft',
  `visibility` varchar(255) NOT NULL DEFAULT 'private',
  `quiz_image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `quiz_answers`
--

CREATE TABLE `quiz_answers` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `quiz_record_id` bigint(20) UNSIGNED NOT NULL,
  `question_bank_id` bigint(20) UNSIGNED NOT NULL,
  `selected_choice_id` bigint(20) UNSIGNED DEFAULT NULL,
  `answer_text` text DEFAULT NULL,
  `is_correct` tinyint(1) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `quiz_choices`
--

CREATE TABLE `quiz_choices` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `question_bank_id` bigint(20) UNSIGNED NOT NULL,
  `choice_text` varchar(255) DEFAULT NULL,
  `choice_image` varchar(255) DEFAULT NULL,
  `is_correct` tinyint(1) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `quiz_questions`
--

CREATE TABLE `quiz_questions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `quiz_id` bigint(20) UNSIGNED NOT NULL,
  `question_bank_id` bigint(20) UNSIGNED NOT NULL,
  `time_limit_seconds` int(11) NOT NULL DEFAULT 10,
  `points` int(11) NOT NULL DEFAULT 1,
  `order_no` int(11) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `quiz_records`
--

CREATE TABLE `quiz_records` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `quiz_id` bigint(20) UNSIGNED NOT NULL,
  `quiz_session_id` bigint(20) UNSIGNED DEFAULT NULL,
  `student_id` bigint(20) UNSIGNED NOT NULL,
  `score` int(11) NOT NULL,
  `question_order` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`question_order`)),
  `started_at` datetime NOT NULL,
  `completed_at` datetime DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `quiz_sessions`
--

CREATE TABLE `quiz_sessions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `quiz_id` bigint(20) UNSIGNED NOT NULL,
  `host_id` bigint(20) UNSIGNED NOT NULL,
  `section_id` bigint(20) UNSIGNED DEFAULT NULL,
  `join_code` varchar(255) NOT NULL,
  `shuffle_question` tinyint(1) NOT NULL DEFAULT 0,
  `shuffle_choices` tinyint(1) NOT NULL DEFAULT 0,
  `max_attempt` int(11) NOT NULL DEFAULT 1,
  `start_time` datetime NOT NULL,
  `end_time` datetime DEFAULT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'scheduled',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sections`
--

CREATE TABLE `sections` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `grade_level_id` bigint(20) UNSIGNED NOT NULL,
  `adviser_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('1XvNgFk3e33Ayhf3A1bGqzBpWAH9WEVpr0Du5ngv', NULL, '192.168.100.15', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36 Edg/150.0.0.0', 'YToyOntzOjY6Il90b2tlbiI7czo0MDoiZm5DRHhNV1l4c2llNE1hQUJERmRjeXd4bzg0bTNwblVVZm5vTmhtViI7czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1784660914),
('6DkUwUyi5fwZs8m32H7hLcdZxsm4Yo1ID1mpvzW7', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36 Edg/150.0.0.0', 'YToyOntzOjY6Il90b2tlbiI7czo0MDoiOVQ5bVhsQXpiWGVWNXhpdnVSYmxtWkZobm9OU0RuTGhUZmF3TGthUyI7czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1784728703),
('ETI7oL2Vqx0Nj7U5PDovofxpUIvrgxTnoHLjHFLx', NULL, '192.168.100.74', 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Mobile Safari/537.36', 'YToyOntzOjY6Il90b2tlbiI7czo0MDoiNncwMDdJaEw4WWxCUjhyWWZzY3ZQTG5yZ3FaR3AxQnIyOTV3MnJTUyI7czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1784660843);

-- --------------------------------------------------------

--
-- Table structure for table `students`
--

CREATE TABLE `students` (
  `student_id` bigint(20) UNSIGNED NOT NULL,
  `lrn` varchar(255) NOT NULL,
  `firstName` varchar(255) NOT NULL,
  `middleName` varchar(255) DEFAULT NULL,
  `lastName` varchar(255) NOT NULL,
  `grade_level_id` bigint(20) UNSIGNED NOT NULL,
  `section_id` bigint(20) UNSIGNED NOT NULL,
  `qr_code` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `student_answers`
--

CREATE TABLE `student_answers` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `student_assessment_id` bigint(20) UNSIGNED NOT NULL,
  `question_id` bigint(20) UNSIGNED NOT NULL,
  `choice_id` bigint(20) UNSIGNED NOT NULL,
  `is_correct` tinyint(1) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `student_assessments`
--

CREATE TABLE `student_assessments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `student_id` bigint(20) UNSIGNED NOT NULL,
  `lesson_id` bigint(20) UNSIGNED NOT NULL,
  `attempt_number` int(11) NOT NULL DEFAULT 0,
  `score` int(11) NOT NULL DEFAULT 0,
  `started_at` timestamp NULL DEFAULT NULL,
  `completed_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `teachers`
--

CREATE TABLE `teachers` (
  `teacher_id` bigint(20) UNSIGNED NOT NULL,
  `firstName` varchar(255) NOT NULL,
  `middleName` varchar(255) DEFAULT NULL,
  `lastName` varchar(255) NOT NULL,
  `grade_level_id` bigint(20) UNSIGNED NOT NULL,
  `section_id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `username` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(255) NOT NULL DEFAULT 'user',
  `profile_pic` varchar(255) DEFAULT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `role`, `profile_pic`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'admin', '$2y$12$nnjJVitbLc0JYKf/4VnxtuZVwOLLOCYDMzka.SS1Bs1GajsABfIx6', 'Admin', NULL, NULL, '2026-07-22 14:25:24', '2026-07-22 14:25:24');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `audits`
--
ALTER TABLE `audits`
  ADD PRIMARY KEY (`id`),
  ADD KEY `audits_auditable_type_auditable_id_index` (`auditable_type`,`auditable_id`),
  ADD KEY `audits_user_id_user_type_index` (`user_id`,`user_type`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `chapters`
--
ALTER TABLE `chapters`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `choices`
--
ALTER TABLE `choices`
  ADD PRIMARY KEY (`id`),
  ADD KEY `choices_question_id_foreign` (`question_id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `grade_levels`
--
ALTER TABLE `grade_levels`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `instruction_progress`
--
ALTER TABLE `instruction_progress`
  ADD PRIMARY KEY (`id`),
  ADD KEY `instruction_progress_student_id_foreign` (`student_id`),
  ADD KEY `instruction_progress_lesson_id_foreign` (`lesson_id`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `lessons`
--
ALTER TABLE `lessons`
  ADD PRIMARY KEY (`id`),
  ADD KEY `lessons_chapter_id_foreign` (`chapter_id`);

--
-- Indexes for table `lesson_progress`
--
ALTER TABLE `lesson_progress`
  ADD PRIMARY KEY (`id`),
  ADD KEY `lesson_progress_student_id_foreign` (`student_id`),
  ADD KEY `lesson_progress_lesson_id_foreign` (`lesson_id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `questions`
--
ALTER TABLE `questions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `questions_lesson_id_foreign` (`lesson_id`);

--
-- Indexes for table `question_banks`
--
ALTER TABLE `question_banks`
  ADD PRIMARY KEY (`id`),
  ADD KEY `question_banks_created_by_foreign` (`created_by`);

--
-- Indexes for table `quizzes`
--
ALTER TABLE `quizzes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `quizzes_created_by_foreign` (`created_by`),
  ADD KEY `quizzes_grade_level_id_foreign` (`grade_level_id`);

--
-- Indexes for table `quiz_answers`
--
ALTER TABLE `quiz_answers`
  ADD PRIMARY KEY (`id`),
  ADD KEY `quiz_answers_quiz_record_id_foreign` (`quiz_record_id`),
  ADD KEY `quiz_answers_question_bank_id_foreign` (`question_bank_id`),
  ADD KEY `quiz_answers_selected_choice_id_foreign` (`selected_choice_id`);

--
-- Indexes for table `quiz_choices`
--
ALTER TABLE `quiz_choices`
  ADD PRIMARY KEY (`id`),
  ADD KEY `quiz_choices_question_bank_id_foreign` (`question_bank_id`);

--
-- Indexes for table `quiz_questions`
--
ALTER TABLE `quiz_questions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `quiz_questions_quiz_id_foreign` (`quiz_id`),
  ADD KEY `quiz_questions_question_bank_id_foreign` (`question_bank_id`);

--
-- Indexes for table `quiz_records`
--
ALTER TABLE `quiz_records`
  ADD PRIMARY KEY (`id`),
  ADD KEY `quiz_records_quiz_id_foreign` (`quiz_id`),
  ADD KEY `quiz_records_student_id_foreign` (`student_id`),
  ADD KEY `quiz_records_quiz_session_id_foreign` (`quiz_session_id`);

--
-- Indexes for table `quiz_sessions`
--
ALTER TABLE `quiz_sessions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `quiz_sessions_join_code_unique` (`join_code`),
  ADD KEY `quiz_sessions_quiz_id_foreign` (`quiz_id`),
  ADD KEY `quiz_sessions_host_id_foreign` (`host_id`),
  ADD KEY `quiz_sessions_section_id_foreign` (`section_id`);

--
-- Indexes for table `sections`
--
ALTER TABLE `sections`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sections_grade_level_id_foreign` (`grade_level_id`),
  ADD KEY `sections_adviser_id_foreign` (`adviser_id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `students`
--
ALTER TABLE `students`
  ADD PRIMARY KEY (`student_id`),
  ADD UNIQUE KEY `students_lrn_unique` (`lrn`),
  ADD KEY `students_grade_level_id_foreign` (`grade_level_id`),
  ADD KEY `students_section_id_foreign` (`section_id`);

--
-- Indexes for table `student_answers`
--
ALTER TABLE `student_answers`
  ADD PRIMARY KEY (`id`),
  ADD KEY `student_answers_student_assessment_id_foreign` (`student_assessment_id`),
  ADD KEY `student_answers_question_id_foreign` (`question_id`),
  ADD KEY `student_answers_choice_id_foreign` (`choice_id`);

--
-- Indexes for table `student_assessments`
--
ALTER TABLE `student_assessments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `student_assessments_student_id_foreign` (`student_id`),
  ADD KEY `student_assessments_lesson_id_foreign` (`lesson_id`);

--
-- Indexes for table `teachers`
--
ALTER TABLE `teachers`
  ADD PRIMARY KEY (`teacher_id`),
  ADD KEY `teachers_grade_level_id_foreign` (`grade_level_id`),
  ADD KEY `teachers_section_id_foreign` (`section_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_username_unique` (`username`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `audits`
--
ALTER TABLE `audits`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `chapters`
--
ALTER TABLE `chapters`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `choices`
--
ALTER TABLE `choices`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=527;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `grade_levels`
--
ALTER TABLE `grade_levels`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `instruction_progress`
--
ALTER TABLE `instruction_progress`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `lessons`
--
ALTER TABLE `lessons`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `lesson_progress`
--
ALTER TABLE `lesson_progress`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=45;

--
-- AUTO_INCREMENT for table `questions`
--
ALTER TABLE `questions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=175;

--
-- AUTO_INCREMENT for table `question_banks`
--
ALTER TABLE `question_banks`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `quizzes`
--
ALTER TABLE `quizzes`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `quiz_answers`
--
ALTER TABLE `quiz_answers`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `quiz_choices`
--
ALTER TABLE `quiz_choices`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `quiz_questions`
--
ALTER TABLE `quiz_questions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `quiz_records`
--
ALTER TABLE `quiz_records`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `quiz_sessions`
--
ALTER TABLE `quiz_sessions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `sections`
--
ALTER TABLE `sections`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `student_answers`
--
ALTER TABLE `student_answers`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `student_assessments`
--
ALTER TABLE `student_assessments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `choices`
--
ALTER TABLE `choices`
  ADD CONSTRAINT `choices_question_id_foreign` FOREIGN KEY (`question_id`) REFERENCES `questions` (`id`);

--
-- Constraints for table `instruction_progress`
--
ALTER TABLE `instruction_progress`
  ADD CONSTRAINT `instruction_progress_lesson_id_foreign` FOREIGN KEY (`lesson_id`) REFERENCES `lessons` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `instruction_progress_student_id_foreign` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`) ON DELETE CASCADE;

--
-- Constraints for table `lessons`
--
ALTER TABLE `lessons`
  ADD CONSTRAINT `lessons_chapter_id_foreign` FOREIGN KEY (`chapter_id`) REFERENCES `chapters` (`id`);

--
-- Constraints for table `lesson_progress`
--
ALTER TABLE `lesson_progress`
  ADD CONSTRAINT `lesson_progress_lesson_id_foreign` FOREIGN KEY (`lesson_id`) REFERENCES `lessons` (`id`),
  ADD CONSTRAINT `lesson_progress_student_id_foreign` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`);

--
-- Constraints for table `questions`
--
ALTER TABLE `questions`
  ADD CONSTRAINT `questions_lesson_id_foreign` FOREIGN KEY (`lesson_id`) REFERENCES `lessons` (`id`);

--
-- Constraints for table `question_banks`
--
ALTER TABLE `question_banks`
  ADD CONSTRAINT `question_banks_created_by_foreign` FOREIGN KEY (`created_by`) REFERENCES `teachers` (`teacher_id`) ON DELETE CASCADE;

--
-- Constraints for table `quizzes`
--
ALTER TABLE `quizzes`
  ADD CONSTRAINT `quizzes_created_by_foreign` FOREIGN KEY (`created_by`) REFERENCES `teachers` (`teacher_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `quizzes_grade_level_id_foreign` FOREIGN KEY (`grade_level_id`) REFERENCES `grade_levels` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `quiz_answers`
--
ALTER TABLE `quiz_answers`
  ADD CONSTRAINT `quiz_answers_question_bank_id_foreign` FOREIGN KEY (`question_bank_id`) REFERENCES `question_banks` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `quiz_answers_quiz_record_id_foreign` FOREIGN KEY (`quiz_record_id`) REFERENCES `quiz_records` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `quiz_answers_selected_choice_id_foreign` FOREIGN KEY (`selected_choice_id`) REFERENCES `quiz_choices` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `quiz_choices`
--
ALTER TABLE `quiz_choices`
  ADD CONSTRAINT `quiz_choices_question_bank_id_foreign` FOREIGN KEY (`question_bank_id`) REFERENCES `question_banks` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `quiz_questions`
--
ALTER TABLE `quiz_questions`
  ADD CONSTRAINT `quiz_questions_question_bank_id_foreign` FOREIGN KEY (`question_bank_id`) REFERENCES `question_banks` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `quiz_questions_quiz_id_foreign` FOREIGN KEY (`quiz_id`) REFERENCES `quizzes` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `quiz_records`
--
ALTER TABLE `quiz_records`
  ADD CONSTRAINT `quiz_records_quiz_id_foreign` FOREIGN KEY (`quiz_id`) REFERENCES `quizzes` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `quiz_records_quiz_session_id_foreign` FOREIGN KEY (`quiz_session_id`) REFERENCES `quiz_sessions` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `quiz_records_student_id_foreign` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`) ON DELETE CASCADE;

--
-- Constraints for table `quiz_sessions`
--
ALTER TABLE `quiz_sessions`
  ADD CONSTRAINT `quiz_sessions_host_id_foreign` FOREIGN KEY (`host_id`) REFERENCES `teachers` (`teacher_id`) ON DELETE CASCADE,
  ADD CONSTRAINT `quiz_sessions_quiz_id_foreign` FOREIGN KEY (`quiz_id`) REFERENCES `quizzes` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `quiz_sessions_section_id_foreign` FOREIGN KEY (`section_id`) REFERENCES `sections` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `sections`
--
ALTER TABLE `sections`
  ADD CONSTRAINT `sections_adviser_id_foreign` FOREIGN KEY (`adviser_id`) REFERENCES `teachers` (`teacher_id`) ON DELETE SET NULL,
  ADD CONSTRAINT `sections_grade_level_id_foreign` FOREIGN KEY (`grade_level_id`) REFERENCES `grade_levels` (`id`);

--
-- Constraints for table `students`
--
ALTER TABLE `students`
  ADD CONSTRAINT `students_grade_level_id_foreign` FOREIGN KEY (`grade_level_id`) REFERENCES `grade_levels` (`id`),
  ADD CONSTRAINT `students_section_id_foreign` FOREIGN KEY (`section_id`) REFERENCES `sections` (`id`),
  ADD CONSTRAINT `students_student_id_foreign` FOREIGN KEY (`student_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `student_answers`
--
ALTER TABLE `student_answers`
  ADD CONSTRAINT `student_answers_choice_id_foreign` FOREIGN KEY (`choice_id`) REFERENCES `choices` (`id`),
  ADD CONSTRAINT `student_answers_question_id_foreign` FOREIGN KEY (`question_id`) REFERENCES `questions` (`id`),
  ADD CONSTRAINT `student_answers_student_assessment_id_foreign` FOREIGN KEY (`student_assessment_id`) REFERENCES `student_assessments` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `student_assessments`
--
ALTER TABLE `student_assessments`
  ADD CONSTRAINT `student_assessments_lesson_id_foreign` FOREIGN KEY (`lesson_id`) REFERENCES `lessons` (`id`),
  ADD CONSTRAINT `student_assessments_student_id_foreign` FOREIGN KEY (`student_id`) REFERENCES `students` (`student_id`);

--
-- Constraints for table `teachers`
--
ALTER TABLE `teachers`
  ADD CONSTRAINT `teachers_grade_level_id_foreign` FOREIGN KEY (`grade_level_id`) REFERENCES `grade_levels` (`id`),
  ADD CONSTRAINT `teachers_section_id_foreign` FOREIGN KEY (`section_id`) REFERENCES `sections` (`id`),
  ADD CONSTRAINT `teachers_teacher_id_foreign` FOREIGN KEY (`teacher_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
