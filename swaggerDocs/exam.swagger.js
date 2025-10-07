/**
 * @swagger
 * tags:
 *   name: Exams
 *   description: Exam Management APIs
 */

/**
 * @swagger
 * /exams:
 *   get:
 *     summary: Get all exams
 *     tags: [Exams]
 *     responses:
 *       200:
 *         description: List of all exams
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Exam'
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /exams:
 *   post:
 *     summary: Create a new exam
 *     tags: [Exams]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ExamInput'
 *     responses:
 *       201:
 *         description: Exam created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Exam'
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /exams/{subjectCode}:
 *   get:
 *     summary: Get exam by subject code
 *     tags: [Exams]
 *     parameters:
 *       - in: path
 *         name: subjectCode
 *         required: true
 *         schema:
 *           type: string
 *         description: Subject code of the exam
 *     responses:
 *       200:
 *         description: Exam details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Exam'
 *       404:
 *         description: Exam not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /exams/update:
 *   put:
 *     summary: Update an exam by subject code
 *     tags: [Exams]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - subjectCode
 *             properties:
 *               subjectCode:
 *                 type: string
 *                 example: "SCI102"
 *               examName:
 *                 type: string
 *                 example: "Annual Examination"
 *               examType:
 *                 type: string
 *                 example: "written"
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2025-03-15"
 *               startTime:
 *                 type: string
 *                 example: "09:00"
 *               endTime:
 *                 type: string
 *                 example: "12:00"
 *               duration:
 *                 type: number
 *                 example: 180
 *               totalMarks:
 *                 type: number
 *                 example: 100
 *               passingMarks:
 *                 type: number
 *                 example: 35
 *               examiner:
 *                 type: string
 *                 example: "Ms. Neha Gupta"
 *               roomNumber:
 *                 type: string
 *                 example: "Hall-2"
 *               instructions:
 *                 type: string
 *                 example: "Answer all questions. No extra sheet allowed."
 *               academicYear:
 *                 type: string
 *                 example: "2025-2026"
 *               status:
 *                 type: string
 *                 example: "scheduled"
 *     responses:
 *       200:
 *         description: Exam updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Exam not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /exams/delete:
 *   delete:
 *     summary: Delete an exam by subject code
 *     tags: [Exams]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - subjectCode
 *             properties:
 *               subjectCode:
 *                 type: string
 *                 example: "SCI102"
 *     responses:
 *       200:
 *         description: Exam deleted successfully
 *       404:
 *         description: Exam not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Exam:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: Auto-generated ID
 *         examName:
 *           type: string
 *           example: "Annual Examination"
 *         examType:
 *           type: string
 *           example: "written"
 *         subject:
 *           type: string
 *           example: "Science"
 *         subjectCode:
 *           type: string
 *           example: "SCI102"
 *         class:
 *           type: string
 *           example: "10th"
 *         section:
 *           type: string
 *           example: "B"
 *         date:
 *           type: string
 *           format: date
 *           example: "2025-03-15"
 *         startTime:
 *           type: string
 *           example: "09:00"
 *         endTime:
 *           type: string
 *           example: "12:00"
 *         duration:
 *           type: number
 *           example: 180
 *         totalMarks:
 *           type: number
 *           example: 100
 *         passingMarks:
 *           type: number
 *           example: 35
 *         examiner:
 *           type: string
 *           example: "Ms. Neha Gupta"
 *         roomNumber:
 *           type: string
 *           example: "Hall-2"
 *         instructions:
 *           type: string
 *           example: "Answer all questions. No extra sheet allowed."
 *         academicYear:
 *           type: string
 *           example: "2025-2026"
 *         status:
 *           type: string
 *           example: "scheduled"
 *
 *     ExamInput:
 *       type: object
 *       required:
 *         - examName
 *         - subject
 *         - subjectCode
 *         - class
 *       properties:
 *         examName:
 *           type: string
 *           example: "Annual Examination"
 *         examType:
 *           type: string
 *           example: "written"
 *         subject:
 *           type: string
 *           example: "Science"
 *         subjectCode:
 *           type: string
 *           example: "SCI102"
 *         class:
 *           type: string
 *           example: "10th"
 *         section:
 *           type: string
 *           example: "B"
 *         date:
 *           type: string
 *           format: date
 *           example: "2025-03-15"
 *         startTime:
 *           type: string
 *           example: "09:00"
 *         endTime:
 *           type: string
 *           example: "12:00"
 *         duration:
 *           type: number
 *           example: 180
 *         totalMarks:
 *           type: number
 *           example: 100
 *         passingMarks:
 *           type: number
 *           example: 35
 *         examiner:
 *           type: string
 *           example: "Ms. Neha Gupta"
 *         roomNumber:
 *           type: string
 *           example: "Hall-2"
 *         instructions:
 *           type: string
 *           example: "Answer all questions. No extra sheet allowed."
 *         academicYear:
 *           type: string
 *           example: "2025-2026"
 *         status:
 *           type: string
 *           example: "scheduled"
 */