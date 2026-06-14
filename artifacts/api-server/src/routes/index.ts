import { Router, type IRouter } from "express";
import healthRouter from "./health";
import contactRouter from "./contact";
import analyticsRouter from "./analytics";
import adminRouter from "./admin";
import authRouter from "./auth";
import aiRouter from "./ai";
import flashcardsRouter from "./flashcards";
import forumRouter from "./forum";
import userRouter from "./user";
import paymentsRouter from "./payments";
import learningRouter from "./learning";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(aiRouter);
router.use(flashcardsRouter);
router.use(forumRouter);
router.use(userRouter);
router.use(learningRouter);
router.use(paymentsRouter);
router.use(contactRouter);
router.use(analyticsRouter);
router.use(adminRouter);

export default router;
