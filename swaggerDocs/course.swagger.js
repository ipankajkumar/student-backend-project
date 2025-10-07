/**
 * @swagger
 * tags:
 *   name: Courses
 *   description: Course Management APIs
 */

/**
 * @swagger
 * /courses:
 *   get:
 *     summary: Get all courses
 *     tags: [Courses]
 *     responses:
 *       200:
 *         description: List of all courses
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Course'
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /courses:
 *   post:
 *     summary: Create a new course
 *     tags: [Courses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CourseInput'
 *     responses:
 *       201:
 *         description: Course created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Course'
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /courses/{courseCode}:
 *   get:
 *     summary: Get a course by course code
 *     tags: [Courses]
 *     parameters:
 *       - in: path
 *         name: courseCode
 *         required: true
 *         schema:
 *           type: string
 *         description: Course code of the course
 *     responses:
 *       200:
 *         description: Course details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Course'
 *       404:
 *         description: Course not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /courses/update:
 *   put:
 *     summary: Update a course by course code
 *     tags: [Courses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - courseCode
 *             properties:
 *               courseCode:
 *                 type: string
 *                 example: "SCI102"
 *               title:
 *                 type: string
 *                 example: "Science"
 *               description:
 *                 type: string
 *                 example: "Physics and Chemistry course"
 *               teacher:
 *                 type: string
 *                 example: "634b8f92c1234567890abcd1"
 *               students:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["634b8f92c1234567890abcd2","634b8f92c1234567890abcd3"]
 *               duration:
 *                 type: string
 *                 example: "3 months"
 *               credits:
 *                 type: number
 *                 example: 4
 *               level:
 *                 type: string
 *                 enum: [beginner, intermediate, advanced]
 *                 example: "beginner"
 *               category:
 *                 type: string
 *                 example: "Science"
 *               prerequisites:
 *                 type: string
 *                 example: "Basic Math"
 *               capacity:
 *                 type: number
 *                 example: 50
 *               status:
 *                 type: string
 *                 enum: [upcoming, active, completed]
 *                 example: "upcoming"
 *               startDate:
 *                 type: string
 *                 format: date
 *                 example: "2025-06-01"
 *               endDate:
 *                 type: string
 *                 format: date
 *                 example: "2025-09-01"
 *     responses:
 *       200:
 *         description: Course updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Course not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /courses/delete:
 *   delete:
 *     summary: Delete a course by course code
 *     tags: [Courses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - courseCode
 *             properties:
 *               courseCode:
 *                 type: string
 *                 example: "SCI102"
 *     responses:
 *       200:
 *         description: Course deleted successfully
 *       404:
 *         description: Course not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Course:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: Auto-generated ID
 *         courseCode:
 *           type: string
 *           example: "SCI102"
 *         title:
 *           type: string
 *           example: "Science"
 *         description:
 *           type: string
 *           example: "Physics and Chemistry course"
 *         teacher:
 *           type: string
 *           example: "634b8f92c1234567890abcd1"
 *         students:
 *           type: array
 *           items:
 *             type: string
 *           example: ["634b8f92c1234567890abcd2","634b8f92c1234567890abcd3"]
 *         duration:
 *           type: string
 *           example: "3 months"
 *         credits:
 *           type: number
 *           example: 4
 *         level:
 *           type: string
 *           enum: [beginner, intermediate, advanced]
 *           example: "beginner"
 *         category:
 *           type: string
 *           example: "Science"
 *         prerequisites:
 *           type: string
 *           example: "Basic Math"
 *         capacity:
 *           type: number
 *           example: 50
 *         status:
 *           type: string
 *           enum: [upcoming, active, completed]
 *           example: "upcoming"
 *         startDate:
 *           type: string
 *           format: date
 *           example: "2025-06-01"
 *         endDate:
 *           type: string
 *           format: date
 *           example: "2025-09-01"
 *
 *     CourseInput:
 *       type: object
 *       required:
 *         - courseCode
 *         - title
 *         - description
 *         - teacher
 *       properties:
 *         courseCode:
 *           type: string
 *           example: "SCI102"
 *         title:
 *           type: string
 *           example: "Science"
 *         description:
 *           type: string
 *           example: "Physics and Chemistry course"
 *         teacher:
 *           type: string
 *           example: "634b8f92c1234567890abcd1"
 *         students:
 *           type: array
 *           items:
 *             type: string
 *           example: ["634b8f92c1234567890abcd2","634b8f92c1234567890abcd3"]
 *         duration:
 *           type: string
 *           example: "3 months"
 *         credits:
 *           type: number
 *           example: 4
 *         level:
 *           type: string
 *           enum: [beginner, intermediate, advanced]
 *           example: "beginner"
 *         category:
 *           type: string
 *           example: "Science"
 *         prerequisites:
 *           type: string
 *           example: "Basic Math"
 *         capacity:
 *           type: number
 *           example: 50
 *         status:
 *           type: string
 *           enum: [upcoming, active, completed]
 *           example: "upcoming"
 *         startDate:
 *           type: string
 *           format: date
 *           example: "2025-06-01"
 *         endDate:
 *           type: string
 *           format: date
 *           example: "2025-09-01"
 */