"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateLoanNewLabs = void 0;
const isCreateNewLabsDTO = (value) => {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        return false;
    }
    const loan = value;
    return (typeof loan.aula === 'string' && loan.aula.trim() !== '' &&
        typeof loan.nombreUsuario === 'string' && loan.nombreUsuario.trim() !== '' &&
        typeof loan.contraseñaUsuario === 'string' && loan.contraseñaUsuario.trim() !== '');
};
const validateLoanNewLabs = (req, res, next) => {
    const body = req.body;
    if (!isCreateNewLabsDTO(body)) {
        res.status(400).json({
            success: false,
            error: 'Datos del laboratorio inválidos.'
        });
        return;
    }
    next();
};
exports.validateLoanNewLabs = validateLoanNewLabs;
