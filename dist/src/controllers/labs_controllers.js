"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LabsController = void 0;
class LabsController {
    static getListLabs = (req, res) => {
        res.status(501).json({
            success: false,
            message: `Lista no encontrada de laboratorios y espacios fisicos`
        });
    };
    static postLabs = (req, res) => {
        res.status(501).json({
            success: false,
            message: `Formulario de registro no encontrado`
        });
    };
    static updateLabs = (req, res) => {
        const { id } = req.params;
        res.status(501).json({
            success: false,
            message: `Laboratorio o Espacio no encontrado: ${id}`
        });
    };
}
exports.LabsController = LabsController;
