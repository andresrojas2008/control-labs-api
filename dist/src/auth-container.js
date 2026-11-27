"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = void 0;
const prisma_1 = require("./db/prisma");
const prisma_user_repository_1 = require("./repositories/prisma-user.repository");
const auth_service_1 = require("./services/auth.service");
const userRepository = new prisma_user_repository_1.PrismaUserRepository(prisma_1.prisma);
exports.authService = new auth_service_1.AuthService(userRepository);
