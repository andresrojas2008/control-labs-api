"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoanService = void 0;
const domain_error_1 = require("../errors/domain.error");
class LoanService {
    loanRepository;
    constructor(loanRepository) {
        this.loanRepository = loanRepository;
    }
    async createLoan(input) {
        if (!(await this.loanRepository.isActiveInstructor(input.instructorId))) {
            throw new domain_error_1.DomainError('VALIDATION_ERROR', 'El instructor seleccionado no existe o no está activo.');
        }
        return this.loanRepository.create(input);
    }
    getLoans(filters = {}) {
        return this.loanRepository.findAll(filters);
    }
    async getLoanDetail(id, ownership = {}) {
        const loan = await this.loanRepository.findById(id);
        if (!loan) {
            throw new domain_error_1.DomainError('NOT_FOUND', `No existe un préstamo con identificador ${id}.`);
        }
        if ((ownership.instructorId && loan.instructorId !== ownership.instructorId) ||
            (ownership.guardaId && loan.guardaId !== ownership.guardaId)) {
            throw new domain_error_1.DomainError('FORBIDDEN', 'No tienes permiso para consultar este préstamo.');
        }
        return loan;
    }
    async acceptLoan(id, instructorId) {
        await this.getLoanDetail(id, { instructorId });
        const updatedLoan = await this.loanRepository.updateStatus(id, 'PENDIENTE_APROBACION', 'APROBADO_Y_FIRMADO');
        if (updatedLoan) {
            return updatedLoan;
        }
        const currentLoan = await this.loanRepository.findById(id);
        if (!currentLoan) {
            throw new domain_error_1.DomainError('NOT_FOUND', `No existe un préstamo con identificador ${id}.`);
        }
        if (currentLoan.instructorId !== instructorId) {
            throw new domain_error_1.DomainError('FORBIDDEN', 'No tienes permiso para aceptar este préstamo.');
        }
        throw new domain_error_1.DomainError('CONFLICT', 'El préstamo ya fue aceptado y no puede aceptarse nuevamente.');
    }
}
exports.LoanService = LoanService;
