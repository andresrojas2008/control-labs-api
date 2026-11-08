"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateLoanUsuarios = void 0;
const isCreateUsuarioDTO = (value) => {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        return false;
    }
    const loan = value;
    return (typeof loan.aula === 'string' && loan.aula.trim() !== '' &&
        typeof loan.nombreUsuario === 'string' && loan.nombreUsuario.trim() !== '' &&
        typeof loan.contraseñaUsuario === 'string' && loan.contraseñaUsuario.trim() !== '' &&
        typeof loan.rolUsuario === 'string' && loan.rolUsuario.trim() !== '');
};
const validateLoanUsuarios = (req, res, next) => {
    const body = req.body;
    if (!isCreateUsuarioDTO(body)) {
        res.status(400).json({
            success: false,
            error: 'Datos del usuario inválidos.'
        });
        return;
    }
    next();
};
exports.validateLoanUsuarios = validateLoanUsuarios;
