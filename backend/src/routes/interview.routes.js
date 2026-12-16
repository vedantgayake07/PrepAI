const express = require("express");
const interviewRouter = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const interviewController = require("../controllers/interview.controller");
const upload = require("../middlewares/file.middleware");

/**
 * @route POST /api/interview
 * @description Generate an interview report based on the provided resume, self-description, and job description.
 * @access Private
 */
interviewRouter.post("/",authMiddleware.authUser , upload.single("resume"), interviewController.generateInterviewReportController); 

/**
 * @route GET /api/interview/report/:interviewId
 * @description Retrieve the interview report for a specific interview ID.
 * @access Private
 */
interviewRouter.get("/report/:interviewId", authMiddleware.authUser, interviewController.getInterviewReportByIdController);

/**
 * @route GET /api/interview/reports
 * @description Retrieve all interview reports for the authenticated user.
 * @access Private
 */
interviewRouter.get("/reports", authMiddleware.authUser, interviewController.getAllInterviewReportsController);

interviewRouter.post("/resume/pdf/:interviewReportId" , authMiddleware.authUser , interviewController.generateResumePdfController);


module.exports = interviewRouter;