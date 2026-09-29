# GLASNES - Gamified Learning and Assessment System

A web-based gamified learning system designed to support elementary students in developing foundational numeracy skills through interactive learning activities, assessments, and game-based experiences.

---

## Overview

GLASNES (Gamified Learning and Assessment System) was developed for Nazareth Elementary School to provide a more engaging and interactive approach to elementary learning.

The system combines educational activities with gamification elements to encourage student participation while providing teachers with tools to manage learning content, activities, and student performance.

The system focuses primarily on Grade 1 to Grade 3 learners and supports learning activities in English and Tagalog.

---

## Problem

Traditional learning activities may not always provide an engaging and interactive experience for young learners.

Teachers also need a structured way to manage learning materials, activities, assessments, and student performance.

The project was developed to address these challenges by providing:

- Interactive learning activities
- Game-based learning experiences
- Structured assessment activities
- Centralized learning content management
- Student performance monitoring

---

## Key Features

### Gamified Learning

- Interactive educational activities
- Game-based learning experiences
- Student-friendly interface
- Progress-based learning
- Interactive classroom environment

### Learning Activities

- Learning activities for Grade 1 to Grade 3
- Numeracy-focused learning content
- Curriculum-aligned learning materials
- Interactive activities
- English and Tagalog language support

### Assessment and Test Bank

- Assessment activities
- Test bank management
- Question management
- Answer management
- Student assessment results
- Performance tracking

### Teacher Dashboard

Teachers can manage and monitor learning activities through a centralized dashboard.

Features include:

- Learning content management
- Activity management
- Question management
- Student performance monitoring
- Assessment result tracking

---

## Tech Stack

### Frontend

- Vue.js
- Inertia.js
- Tailwind CSS
- Vite
- GSAP

### Backend

- Laravel
- PHP
- MySQL

---

## Screenshots

### Student

![Cover Page](docs/screenshots/cover-page.png)
![Lesson Stage](docs/screenshots/lesson-stage.png.png)
![Lesson Tutorial](docs/screenshots/lesson-tutorial.png)
![Lesson Complete](docs/screenshots/lesson-complete.png)
![Quiz](docs/screenshots/quiz.png)



### Teacher

![Quiz List](docs/screenshots/quiz-list.png)
![Quiz Edit](docs/screenshots/quiz-edit.png)
![Quiz Select Question](docs/screenshots/quiz-select-question.png)
![Quiz session](docs/screenshots/quiz-session.png)

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/gilbeee-web/Gamfied-Learning-System.git
cd Gamfied-Learning-System
```

### 2. Install PHP dependencies

```bash
composer install
```

### 3. Install JavaScript dependencies

```bash
npm install
```

### 4. Configure environment

Create a `.env` file from the example:

```bash
cp .env.example .env
```

Then configure your database connection in the `.env` file.

### 5. Generate application key

```bash
php artisan key:generate
```

### 6. Run database migrations

```bash
php artisan migrate
```

### 7. Run database seeder

If the project includes seed data:

```bash
php artisan db:seed
```

### 8. Start the development server

Run Laravel:

```bash
php artisan serve
```

In a separate terminal, run Vite:

```bash
npm run dev
```

The application can then be accessed through the local development URL provided by Laravel.

---

## Author

**Gilbert Sta. Maria**
Junior Full-Stack Web Developer

- Portfolio: [my-portfolio-rust-nu-38.vercel.app](https://my-portfolio-rust-nu-38.vercel.app/)
- GitHub: [github.com/gilbee-web](https://github.com/gilbee-web)