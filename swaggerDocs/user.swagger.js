/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User Management APIs
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: List of all users
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserInput'
 *     responses:
 *       201:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: User already exists
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /users/update:
 *   put:
 *     summary: Update a user by email
 *     tags: [Users]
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
 *                 example: "amitmeena@gmail.com"
 *               username:
 *                 type: string
 *                 example: "Amit Meena"
 *               password:
 *                 type: string
 *                 example: "amit@123"
 *               role:
 *                 type: string
 *                 enum: [admin, teacher, student]
 *                 example: "teacher"
 *     responses:
 *       200:
 *         description: User updated successfully
 *       400:
 *         description: Invalid input or missing email
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /users/delete:
 *   delete:
 *     summary: Delete a user by email
 *     tags: [Users]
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
 *                 example: "amitmena@gmail.com"
 *     responses:
 *       200:
 *         description: User deleted successfully
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: Auto-generated ID
 *         username:
 *           type: string
 *           example: "Amit Meena"
 *         email:
 *           type: string
 *           example: "amitmenna@gmail.com"
 *         role:
 *           type: string
 *           example: "teacher"
 *         createdAt:
 *           type: string
 *           format: date
 *           example: "2025-10-07T12:34:56.789Z"
 *
 *     UserInput:
 *       type: object
 *       required:
 *         - username
 *         - email
 *         - password
 *         - role
 *       properties:
 *         username:
 *           type: string
 *           example: "Amit Meena"
 *         email:
 *           type: string
 *           example: "amitmeena@gmail.com"
 *         password:
 *           type: string
 *           example: "amit@1234"
 *         role:
 *           type: string
 *           enum: [admin, teacher, student]
 *           example: "teacher"
 */