"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const loan_router_1 = __importDefault(require("./loan_router"));
const ApiRouter = (0, express_1.Router)();
ApiRouter.use('/loans', loan_router_1.default);
exports.default = ApiRouter;
