"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateLoanNewGroup = void 0;
const isCreateNewLabsDTO = (value) => {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        return false;
    }
    const loan = value;
    return (typeof loan.idEquipo === 'string' && loan.idEquipo.trim() !== '' &&
        typeof loan.marcaEquipo === 'string' && loan.marcaEquipo.trim() !== '' &&
        typeof loan.herramientas === 'string' && loan.herramientas.trim() !== '');
};
const validateLoanNewGroup = (req, res, next) => {
    const body = req.body;
    if (!isCreateNewLabsDTO(body)) {
        res.status(400).json({
            success: false,
            error: 'Datos del equipo inválidos.'
        });
        return;
    }
    next();
};
exports.validateLoanNewGroup = validateLoanNewGroup;
