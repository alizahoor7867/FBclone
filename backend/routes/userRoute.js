// routes/userRoute.js
import { Router } from "express";
import { RegUser, verifyOTP } from "../controllers/usercontroller.js";

const router = Router();

router.post("/reg-user", RegUser);
router.post("/verify-otp/:user_id", verifyOTP);

export { router as userRouter };
