// import { Router } from "express";
// import { register, login, refresh, logout, getMe } from "../controllers/auth.controller";
// import validateRequest from "../middleware/validateRequest";
// import authenticate, { AuthRequest } from "../middleware/auth.middleware";
// import {
//     registerSchema,
//     loginSchema,
// } from "../validators/auth.validator";
// import authorize from "../middleware/authorize.middleware";
// import { loginLimiter, registerLimiter } from "../middleware/rateLimit.middleware";

// const router = Router();

// // Registration
// router.post(
//     "/register",
//     registerLimiter,
//     validateRequest(registerSchema, "body"),
//     register
// );

// // Login
// router.post(
//     "/login",
//     loginLimiter,
//     validateRequest(loginSchema, "body"),
//     login
// );

// router.post("/refresh", refresh);

// router.post("/logout", logout);

// router.get("/me", authenticate, getMe);

// router.get("/admin", authenticate, authorize("admin"), (req: AuthRequest, res) => {
//     return res.status(200).json({
//         success: true,
//         message: "Welcome Admin",
//         data: req.user,
//     });
// });

// export default router;
