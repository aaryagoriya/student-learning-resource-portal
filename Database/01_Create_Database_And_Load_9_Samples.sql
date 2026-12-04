-- IT6037 Data Access and Management | Team Seven
-- Iteration 2: Database development
-- Run on a fresh MySQL 8 database using an administrative connection.
-- Do not run this setup over an existing data_management database.
-- This script does not drop tables or delete existing data.

CREATE DATABASE IF NOT EXISTS data_management
    CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE data_management;

-- Create the roles table.
CREATE TABLE `roles` (
  `role_id` int NOT NULL AUTO_INCREMENT,
  `role_name` varchar(50) NOT NULL,
  PRIMARY KEY (`role_id`),
  UNIQUE KEY `role_name` (`role_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Create the users table.
CREATE TABLE `users` (
  `user_id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role_id` int NOT NULL,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `email` (`email`),
  KEY `role_id` (`role_id`),
  CONSTRAINT `users_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`role_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Create the categories table.
CREATE TABLE `categories` (
  `category_id` int NOT NULL AUTO_INCREMENT,
  `category_name` varchar(100) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`category_id`),
  UNIQUE KEY `category_name` (`category_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Create the article_types table.
CREATE TABLE `article_types` (
  `article_type_id` int NOT NULL AUTO_INCREMENT,
  `type_name` varchar(100) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`article_type_id`),
  UNIQUE KEY `type_name` (`type_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Create the articles table.
CREATE TABLE `articles` (
  `article_id` int NOT NULL AUTO_INCREMENT,
  `category_id` int NOT NULL,
  `article_type_id` int NOT NULL,
  `title` varchar(255) NOT NULL,
  `born` varchar(50) DEFAULT NULL,
  `died` varchar(50) DEFAULT NULL,
  `nationality` varchar(100) DEFAULT NULL,
  `known_for` varchar(255) DEFAULT NULL,
  `notable_work` text,
  `about` text NOT NULL,
  `year` varchar(50) DEFAULT NULL,
  `medium` varchar(150) DEFAULT NULL,
  `dimensions` varchar(100) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `designed_by` varchar(150) DEFAULT NULL,
  `developer` varchar(150) DEFAULT NULL,
  `created_by` int DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`article_id`),
  KEY `category_id` (`category_id`),
  KEY `article_type_id` (`article_type_id`),
  KEY `created_by` (`created_by`),
  CONSTRAINT `articles_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`category_id`),
  CONSTRAINT `articles_ibfk_2` FOREIGN KEY (`article_type_id`) REFERENCES `article_types` (`article_type_id`),
  CONSTRAINT `articles_ibfk_3` FOREIGN KEY (`created_by`) REFERENCES `users` (`user_id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Source: IT6037_Project_SampleData-1 (1).xlsx, Sheet1, A1:O10.
-- All 15 source fields are preserved. Blank cells become NULL.
-- Numeric years are stored as text to match the approved VARCHAR fields.
-- Insert the original reference data and nine educational articles.
START TRANSACTION;

-- Load roles records.
INSERT INTO `roles` VALUES (3,'Administrator'),(1,'Student'),(2,'Tutor');

-- Load categories records.
INSERT INTO `categories` VALUES (1,'Arts',NULL),(2,'Mathematics',NULL),(3,'Technology',NULL);

-- Load article_types records.
INSERT INTO `article_types` VALUES (1,'Biography',NULL),(2,'Painting',NULL),(3,'Theorem',NULL),(4,'Algorithm',NULL),(5,'Programming Language',NULL);

-- Load articles records.
INSERT INTO `articles` (
    `article_id`, `category_id`, `article_type_id`, `title`, `born`, `died`, `nationality`, `known_for`, `notable_work`, `about`,
    `year`, `medium`, `dimensions`, `location`, `designed_by`, `developer`, `created_by`, `created_at`, `updated_at`
) VALUES
    (1,1,1,'Claude Monet','1840','1926','French','Painter','Water Lilies','Oscar-Claude Monet was a French painter, a founder of French Impressionist painting and the most consistent and prolific practitioner of the movement\'s philosophy of expressing one\'s perceptions before nature, especially as applied to plein air landscape painting. The term \"Impressionism\" is derived from the title of his painting Impression, soleil levant (Impression, Sunrise), which was exhibited in 1874 in the first of the independent exhibitions mounted by Monet and his associates as an alternative to the Salon de Paris. Monet\'s ambition of documenting the French countryside led him to adopt a method of painting the same scene many times in order to capture the changing of light and the passing of the seasons. From 1883, Monet lived in Giverny, where he purchased a house and property and began a vast landscaping project which included lily ponds that would become the subjects of his best-known works. In 1899, he began painting the water lilies, first in vertical views with a Japanese bridge as a central feature and later in the series of large-scale paintings that was to occupy him continuously for the next 20 years of his life.',NULL,NULL,NULL,NULL,NULL,NULL,NULL,'2026-11-24 15:44:06','2026-11-24 15:44:06'),
    (2,1,1,'Leonardo da Vinci','1452','1519','Italian','Art and Science','Mona Lisa, The Last Supper','Leonardo di ser Piero da Vinci, more commonly Leonardo da Vinci, was an Italian polymath of the Renaissance, whose areas of interest included invention, painting, sculpting, architecture, science, music, mathematics, engineering, literature, anatomy, geology, astronomy, botany, writing, history, and cartography. He has been variously called the father of palaeontology, ichnology, and architecture, and is widely considered one of the greatest painters of all time. Sometimes credited with the inventions of the parachute, helicopter and tank, he epitomised the Renaissance humanist ideal.',NULL,NULL,NULL,NULL,NULL,NULL,NULL,'2026-11-24 15:44:06','2026-11-24 15:44:06'),
    (3,1,2,'Mona Lisa',NULL,NULL,NULL,NULL,NULL,'The Mona Lisa is a half-length portrait painting by the Italian Renaissance artist Leonardo da Vinci that has been described as \"the best known, the most visited, the most written about, the most sung about, the most parodied work of art in the world\". The Mona Lisa is also one of the most valuable paintings in the world. It holds the Guinness World Record for the highest known insurance valuation in history at $100 million in 1962, which is worth nearly $800 million in 2017.','1503-1506','Oil on poplar panel','77cm x53 cm','Musee du Louvre, Paris',NULL,NULL,NULL,'2026-11-24 15:44:06','2026-11-24 15:44:06'),
    (4,2,3,'Pythagorean theorem',NULL,NULL,NULL,NULL,NULL,'In mathematics, the Pythagorean theorem, also known as Pythagoras\' theorem, is a fundamental relation in Euclidean geometry among the three sides of a right triangle. It states that the square of the hypotenuse (the side opposite the right angle) is equal to the sum of the squares of the other two sides. The theorem can be written as an equation relating the lengths of the sides a, b and c, often called the \"Pythagorean equation\": {a^{2}+b^{2}=c^{2},} a^{2}+b^{2}=c^{2}, where c represents the length of the hypotenuse and a and b the lengths of the triangle\'s other two sides. Although it is often argued that knowledge of the theorem predates him, the theorem is named after the ancient Greek mathematician Pythagoras as it is he who, by tradition, is credited with its first proof, although no evidence of it exists.There is some evidence that Babylonian mathematicians understood the formula, although little of it indicates an application within a mathematical framework.Mesopotamian, Indian and Chinese mathematicians all discovered the theorem independently and, in some cases, provided proofs for special cases. The theorem has been given numerous proofs – possibly the most for any mathematical theorem. They are very diverse, including both geometric proofs and algebraic proofs, with some dating back thousands of years. The theorem can be generalized in various ways, including higher-dimensional spaces, to spaces that are not Euclidean, to objects that are not right triangles, and indeed, to objects that are not triangles at all, but n-dimensional solids. The Pythagorean theorem has attracted interest outside mathematics as a symbol of mathematical abstruseness, mystique, or intellectual power; popular references in literature, plays, musicals, songs, stamps and cartoons abound.',NULL,NULL,NULL,NULL,NULL,NULL,NULL,'2026-11-24 15:44:06','2026-11-24 15:44:06'),
    (5,2,1,'Euclid','4th century BC','3rd century BC',NULL,'Euclidean geometry',NULL,'Euclid, sometimes given the name Euclid of Alexandria to distinguish him from Euclides of Megara, was a Greek mathematician, often referred to as the \"founder of geometry\" or the \"father of geometry\". He was active in Alexandria during the reign of Ptolemy I (323–283 BC). His Elements is one of the most influential works in the history of mathematics, serving as the main textbook for teaching mathematics (especially geometry) from the time of its publication until the late 19th or early 20th century. In the Elements, Euclid deduced the theorems of what is now called Euclidean geometry from a small set of axioms. Euclid also wrote works on perspective, conic sections, spherical geometry, number theory, and rigor.',NULL,NULL,NULL,NULL,NULL,NULL,NULL,'2026-11-24 15:44:06','2026-11-24 15:44:06'),
    (6,2,4,'Quicksort',NULL,NULL,NULL,NULL,NULL,'Quicksort (sometimes called partition-exchange sort) is an efficient sorting algorithm, serving as a systematic method for placing the elements of an array in order. Developed by Tony Hoare in 1959 and published in 1961, it is still a commonly used algorithm for sorting. Quicksort is a comparison sort, meaning that it can sort items of any type for which a \"less-than\" relation (formally, a total order) is defined. In efficient implementations it is not a stable sort, meaning that the relative order of equal sort items is not preserved. Quicksort can operate in-place on an array, requiring small additional amounts of memory to perform the sorting. It is very similar to selection sort, except that it does not always choose worst-case partition.',NULL,NULL,NULL,NULL,NULL,NULL,NULL,'2026-11-24 15:44:06','2026-11-24 15:44:06'),
    (7,3,1,'Bill Gates','1955',NULL,'USA','Founder of the Microsoft Corporation ',NULL,'William Henry Gates III is an American business magnate, investor, author, philanthropist, humanitarian, and principal founder of Microsoft Corporation. During his career at Microsoft, Gates held the positions of chairman, CEO and chief software architect, while also being the largest individual shareholder until May 2014. In 1975, Gates and Paul Allen launched Microsoft, which became the world\'s largest PC software company. Gates led the company as chief executive officer until stepping down in January 2000, but he remained as chairman and created the position of chief software architect for himself.',NULL,NULL,NULL,NULL,NULL,NULL,NULL,'2026-11-24 15:44:06','2026-11-24 15:44:06'),
    (8,3,1,'Steve Jobs','1955','2011','USA','Co-creator of the Macintosh, iPod, iPhone, iPad, and first Apple Stores',NULL,'Steven Paul Jobs was an American entrepreneur and business magnate. He was the chairman, chief executive officer (CEO), and a co-founder of Apple Inc., chairman and majority shareholder of Pixar, a member of The Walt Disney Company\'s board of directors following its acquisition of Pixar, and the founder, chairman, and CEO of NeXT. Jobs is widely recognized as a pioneer of the microcomputer revolution of the 1970s and 1980s, along with Apple co-founder Steve Wozniak.',NULL,NULL,NULL,NULL,NULL,NULL,NULL,'2026-11-24 15:44:06','2026-11-24 15:44:06'),
    (9,3,5,'Java',NULL,NULL,NULL,NULL,NULL,'Java is a general-purpose computer-programming language that is concurrent, class-based, object-oriented, and specifically designed to have as few implementation dependencies as possible. It is intended to let application developers \"write once, run anywhere\", meaning that compiled Java code can run on all platforms that support Java without the need for recompilation. Java applications are typically compiled to bytecode that can run on any Java virtual machine (JVM) regardless of computer architecture. As of 2016, Java is one of the most popular programming languages in use, particularly for client-server web applications, with a reported 9 million developers. Java was originally developed by James Gosling at Sun Microsystems (which has since been acquired by Oracle Corporation) and released in 1995 as a core component of Sun Microsystems\' Java platform. The language derives much of its syntax from C and C++, but it has fewer low-level facilities than either of them.',NULL,NULL,NULL,NULL,'James Gosling','Sun Microsystems',NULL,'2026-11-24 15:44:06','2026-11-24 15:44:06');

COMMIT;

-- Verify the five tables and record counts.
SHOW TABLES;
SELECT COUNT(*) AS total_roles FROM roles;
SELECT COUNT(*) AS total_categories FROM categories;
SELECT COUNT(*) AS total_article_types FROM article_types;
SELECT COUNT(*) AS total_articles FROM articles;
SELECT COUNT(*) AS total_users FROM users;
-- Expected: 3 roles, 3 categories, 5 types, 9 articles, 0 users.

-- Check that article relationships display correctly.
SELECT articles.title, categories.category_name, article_types.type_name
FROM articles
JOIN categories ON articles.category_id = categories.category_id
JOIN article_types ON articles.article_type_id = article_types.article_type_id
ORDER BY articles.article_id;
