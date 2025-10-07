/**
 * @swagger
 * tags:
 *   name: Results
 *   description: Result Management APIs
 */

/**
 * @swagger
 * /results:
 *   get:
 *     summary: Get all results
 *     tags: [Results]
 *     responses:
 *       200:
 *         description: List of all results
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Result'
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /results:
 *   post:
 *     summary: Create a new result
 *     tags: [Results]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ResultInput'
 *     responses:
 *       201:
 *         description: Result created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Result'
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /results/{studentId}:
 *   get:
 *     summary: Get result by student ID
 *     tags: [Results]
 *     parameters:
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the student
 *     responses:
 *       200:
 *         description: Student result details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Result'
 *       404:
 *         description: Result not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /results/update:
 *   put:
 *     summary: Update a result by student ID
 *     tags: [Results]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *             properties:
 *               studentId:
 *                 type: string
 *                 example: "634b8f92c1234567890abcd1"
 *               examId:
 *                 type: string
 *                 example: "634b8f92c1234567890efgh2"
 *               marksObtained:
 *                 type: number
 *                 example: 85
 *               grade:
 *                 type: string
 *                 example: "A"
 *               remarks:
 *                 type: string
 *                 example: "Excellent performance"
 *     responses:
 *       200:
 *         description: Result updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Result not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /results/delete:
 *   delete:
 *     summary: Delete a result by student ID
 *     tags: [Results]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *             properties:
 *               studentId:
 *                 type: string
 *                 example: "634b8f92c1234567890abcd1"
 *     responses:
 *       200:
 *         description: Result deleted successfully
 *       404:
 *         description: Result not found
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Result:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: Auto-generated ID
 *         studentId:
 *           type: string
 *           example: "634b8f92c1234567890abcd1"
 *         examId:
 *           type: string
 *           example: "634b8f92c1234567890efgh2"
 *         marksObtained:
 *           type: number
 *           example: 85
 *         grade:
 *           type: string
 *           example: "A"
 *         remarks:
 *           type: string
 *           example: "Excellent performance"
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2025-10-07T10:30:00Z"
 *
 *     ResultInput:
 *       type: object
 *       required:
 *         - studentId
 *         - examId
 *         - marksObtained
 *       properties:
 *         studentId:
 *           type: string
 *           example: "634b8f92c1234567890abcd1"
 *         examId:
 *           type: string
 *           example: "634b8f92c1234567890efgh2"
 *         marksObtained:
 *           type: number
 *           example: 85
 *         grade:
 *           type: string
 *           example: "A"
 *         remarks:
 *           type: string
 *           example: "Excellent performance"
 */