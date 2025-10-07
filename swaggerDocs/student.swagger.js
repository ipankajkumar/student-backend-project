/**
 * @swagger
 * tags:
 *   name: Students
 *   description: Student Management APIs
 */

/**
 * @swagger
 * /students:
 *   get:
 *     summary: Get all students
 *     tags: [Students]
 *     responses:
 *       200:
 *         description: List of all students
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Student'
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /students:
 *   post:
 *     summary: Create a new student
 *     tags: [Students]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StudentInput'
 *     responses:
 *       201:
 *         description: Student created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Student'
 *       400:
 *         description: Student already exists
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /students/{email}:
 *   get:
 *     summary: Get a student by email
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *         description: Email of the student
 *     responses:
 *       200:
 *         description: Student details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Student'
 *       404:
 *         description: Student not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /students/update:
 *   put:
 *     summary: Update a student by email
 *     tags: [Students]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 example: "pankajjangid@gmail.com"
 *               name:
 *                 type: string
 *                 example: "Pankaj jangid"
 *               guardianName:
 *                 type: string
 *                 example: "Girraj Jangid"
 *               dob:
 *                 type: string
 *                 format: date
 *                 example: "2003-11-29"
 *               gender:
 *                 type: string
 *                 enum: [male, female, other]
 *                 example: "male"
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *               guardianContact:
 *                 type: string
 *                 example: "9123456789"
 *               class:
 *                 type: string
 *                 example: "12th"
 *               rollNumber:
 *                 type: string
 *                 example: "STU102"
 *               address:
 *                 type: string
 *                 example: "Delhi, India"
 *               password:
 *                 type: string
 *                 example: "pankajjangid@123"
 *     responses:
 *       200:
 *         description: Student updated successfully
 *       400:
 *         description: Invalid input or missing email
 *       404:
 *         description: Student not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /students/delete:
 *   delete:
 *     summary: Delete a student by email
 *     tags: [Students]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 example: "pankajjangid@gmail.com"
 *     responses:
 *       200:
 *         description: Student deleted successfully
 *       404:
 *         description: Student not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Student:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: Auto-generated ID
 *         name:
 *           type: string
 *           example: "Pankaj Jangid"
 *         guardianName:
 *           type: string
 *           example: "Girraj Prasad"
 *         dob:
 *           type: string
 *           format: date
 *           example: "2003-11-29"
 *         gender:
 *           type: string
 *           example: "male"
 *         email:
 *           type: string
 *           example: "pankajjangid@gmail.com"
 *         phone:
 *           type: string
 *           example: "8890204902"
 *         guardianContact:
 *           type: string
 *           example: "8302403599"
 *         class:
 *           type: string
 *           example: "12th"
 *         rollNumber:
 *           type: string
 *           example: "STU101"
 *         address:
 *           type: string
 *           example: "Alwar, Rajasthan"
 *         admissionDate:
 *           type: string
 *           format: date
 *           example: "2025-06-01"
 *
 *     StudentInput:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *         - class
 *       properties:
 *         name:
 *           type: string
 *           example: "Pankaj jangid"
 *         guardianName:
 *           type: string
 *           example: "Girraj Prasad"
 *         dob:
 *           type: string
 *           format: date
 *           example: "2003-11-29"
 *         gender:
 *           type: string
 *           enum: [male, female, other]
 *           example: "male"
 *         email:
 *           type: string
 *           example: "pankajjangid@gmail.com.com"
 *         password:
 *           type: string
 *           example: "pankaj@123"
 *         phone:
 *           type: string
 *           example: "8890204902"
 *         guardianContact:
 *           type: string
 *           example: "8302404599"
 *         class:
 *           type: string
 *           example: "12th"
 *         rollNumber:
 *           type: string
 *           example: "STU101"
 *         address:
 *           type: string
 *           example: "Alwar, Rajasthan"
 */