"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GroupsController = void 0;
class GroupsController {
    static newGroupLab = (req, res) => {
        res.status(501).json({
            success: false,
            message: `Formulario de registro para equipo no encontrado`
        });
    };
    static listGroupExists = (req, res) => {
        res.status(501).json({
            success: false,
            message: `Lista de grupos existentes en los laboratorios no encontrada`
        });
    };
    static updateGroup = (req, res) => {
        const { id } = req.params;
        res.status(501).json({
            success: false,
            message: `Formulario de actualizacion no encontrado: ${id}`
        });
    };
}
exports.GroupsController = GroupsController;
