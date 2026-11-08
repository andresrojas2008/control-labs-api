"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const validateLoanNewLabs_1 = require("../middlewares/validateLoanNewLabs");
const labs_controllers_1 = require("../controllers/labs_controllers");
const LoanRouter = (0, express_1.Router)();
LoanRouter.get('/labs-areas', labs_controllers_1.LabsController.getListLabs);
LoanRouter.post('/new-labs-areas', validateLoanNewLabs_1.validateLoanNewLabs, labs_controllers_1.LabsController.postLabs);
LoanRouter.patch('/update-labs-areas/:id', labs_controllers_1.LabsController.updateLabs);
