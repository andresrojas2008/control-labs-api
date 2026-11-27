"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoanController = void 0;
const container_1 = require("../container");
const domain_error_1 = require("../errors/domain.error");
class LoanController {
    static getScopeFilter(req) {
        if (req.user?.rol === 'INSTRUCTOR') {
            return { instructorId: req.user.id };
        }
        if (req.user?.rol === 'GUARDA') {
            return { guardaId: req.user.id };
        }
        return {};
    }
    static requireAuthenticatedUser(req) {
        if (!req.user) {
            throw new domain_error_1.DomainError('UNAUTHORIZED', 'Debes iniciar sesión para continuar.');
        }
        return req.user;
    }
    static createLoan = async (req, res, next) => {
        try {
            const user = LoanController.requireAuthenticatedUser(req);
            const loan = await container_1.loanService.createLoan({
                ...req.body,
                guardaId: user.id,
            });
            res.status(201).json({ success: true, data: loan });
        }
        catch (error) {
            next(error);
        }
    };
    static getLoansByFilter = async (req, res, next) => {
        try {
            const { roomId } = req.query;
            const scope = LoanController.getScopeFilter(req);
            const loans = await container_1.loanService.getLoans({
                roomId,
                ...scope,
            });
            res.status(200).json({ success: true, data: loans });
        }
        catch (error) {
            next(error);
        }
    };
    static getLoanById = async (req, res, next) => {
        try {
            const scope = LoanController.getScopeFilter(req);
            const loan = await container_1.loanService.getLoanDetail(req.params.id, scope);
            res.status(200).json({ success: true, data: loan });
        }
        catch (error) {
            next(error);
        }
    };
    static acceptLoanInventory = async (req, res, next) => {
        try {
            const user = LoanController.requireAuthenticatedUser(req);
            const loan = await container_1.loanService.acceptLoan(req.params.id, user.id);
            res.status(200).json({ success: true, data: loan });
        }
        catch (error) {
            next(error);
        }
    };
}
exports.LoanController = LoanController;
