"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const validateLoanNewGroup_1 = require("../middlewares/validateLoanNewGroup");
const group_controllers_1 = require("../controllers/group_controllers");
const LoanRouter = (0, express_1.Router)();
LoanRouter.post('/new-group-labs', validateLoanNewGroup_1.validateLoanNewGroup, group_controllers_1.GroupsController.newGroupLab);
LoanRouter.get('/list-groups-exists', group_controllers_1.GroupsController.listGroupExists);
LoanRouter.patch('/update-group/:id', group_controllers_1.GroupsController.listGroupExists);
