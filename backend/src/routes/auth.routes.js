const {Router} = require("express")
const authRouter = Router()
const authMiddleware = require("../middlewares/auth.middleware")
const authController = require("../controllers/auth.controller")

/**
 * @route POST /api/auth/register
 * @description register user
 * @access public
 */

authRouter.post("/register" , authController.registerUserController)

/**
 * @route POST /api/auth/login
 * @description login user
 * @access public
 */

authRouter.post("/login" , authController.loginUserController)

/**
 * @route GET /api/auth/logout
 * @description logout user
 * @access public
 */
authRouter.get("/logout", authController.logoutUserController)

/**
 * @route GET /api/auth/get-me
 * @description get the user 
 * @access private
 */
authRouter.get("/get-me",authMiddleware.authUser , authController.getMeUserController)

module.exports = authRouter