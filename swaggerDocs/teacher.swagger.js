/**
 * @swagger
 * tags:
 *   name: Teachers
 *   description: Teacher Management APIs
 */

/**
 * @swagger
 * /teachers:
 *   get:
 *     summary: Get all teachers
 *     tags: [Teachers]
 *     responses:
 *       200:
 *         description: List of all teachers
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Teacher'
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /teachers:
 *   post:
 *     summary: Create a new teacher
 *     tags: [Teachers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TeacherInput'
 *     responses:
 *       201:
 *         description: Teacher created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Teacher'
 *       400:
 *         description: Teacher already exists
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /teachers/{email}:
 *   get:
 *     summary: Get a teacher by email
 *     tags: [Teachers]
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *         description: Email of the teacher
 *     responses:
 *       200:
 *         description: Teacher details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Teacher'
 *       404:
 *         description: Teacher not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /teachers/update:
 *   put:
 *     summary: Update a teacher by email
 *     tags: [Teachers]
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
 *                 example: "navya@gmail.com"
 *               name:
 *                 type: string
 *                 example: "Navya Tailor"
 *               dob:
 *                 type: string
 *                 format: date
 *                 example: "1985-05-12"
 *               gender:
 *                 type: string
 *                 enum: [male, female, other]
 *                 example: "female"
 *               subject:
 *                 type: string
 *                 example: "Physics"
 *               qualification:
 *                 type: string
 *                 example: "M.Sc. Physics"
 *               experience:
 *                 type: number
 *                 example: 10
 *               address:
 *                 type: string
 *                 example: "Delhi, India"
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *               password:
 *                 type: string
 *                 example: "navya@123"
 *     responses:
 *       200:
 *         description: Teacher updated successfully
 *       400:
 *         description: Invalid input or missing email
 *       404:
 *         description: Teacher not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /teachers/delete:
 *   delete:
 *     summary: Delete a teacher by email
 *     tags: [Teachers]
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
 *                 example: "navya@gmail.com"
 *     responses:
 *       200:
 *         description: Teacher deleted successfully
 *       404:
 *         description: Teacher not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Teacher:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: Auto-generated ID
 *         name:
 *           type: string
 *           example: "Navya Tailor"
 *         dob:
 *           type: string
 *           format: date
 *           example: "1985-05-12"
 *         gender:
 *           type: string
 *           example: "female"
 *         email:
 *           type: string
 *           example: "navya@gmail.com"
 *         subject:
 *           type: string
 *           example: "Physics"
 *         qualification:
 *           type: string
 *           example: "M.Sc. Physics"
 *         experience:
 *           type: number
 *           example: 10
 *         address:
 *           type: string
 *           example: "Delhi, India"
 *         phone:
 *           type: string
 *           example: "9876543210"
 *
 *     TeacherInput:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *         - subject
 *       properties:
 *         name:
 *           type: string
 *           example: "Navya tailor"
 *         dob:
 *           type: string
 *           format: date
 *           example: "1985-05-12"
 *         gender:
 *           type: string
 *           enum: [male, female, other]
 *           example: "female"
 *         email:
 *           type: string
 *           example: "navya@gmail.com"
 *         password:
 *           type: string
 *           example: "navya@123"
 *         subject:
 *           type: string
 *           example: "Physics"
 *         qualification:
 *           type: string
 *           example: "M.Sc. Physics"
 *         experience:
 *           type: number
 *           example: 10
 *         address:
 *           type: string
 *           example: "Delhi, India"
 *         phone:
 *           type: string
 *           example: "9876543210"
 */