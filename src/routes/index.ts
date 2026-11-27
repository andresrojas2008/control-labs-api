import { Router } from "express";
import LoanRouter from "./loan_router";
import authRoutes from './auth_routes';

const ApiRouter = Router();
ApiRouter.use('/auth', authRoutes);
ApiRouter.use('/loans', LoanRouter)

export default ApiRouter;