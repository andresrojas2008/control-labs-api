"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const loan_router_1 = __importDefault(require("./loan_router"));
const auth_routes_1 = __importDefault(require("./auth.routes"));
const ApiRouter = (0, express_1.Router)();
ApiRouter.use('/auth', auth_routes_1.default);
ApiRouter.use('/loans', loan_router_1.default);
exports.default = ApiRouter;
