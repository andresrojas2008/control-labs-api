"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuariosController = void 0;
class UsuariosController {
    static getLoansUsers = (req, res) => {
        // TODO: pasar id a la operación de aceptación y responder con el resultado.
        res.status(200).json({
            success: true,
            message: `lista de usuarios `,
            perfil_estudiantes: [
                { user: `pedro`, id: `102039490` },
                { user: `sanchez`, id: `3920384829` }
            ],
            perfil_profesores: [],
            perfil_administrador: []
        });
    };
    static addNewUser = (req, res) => {
        res.status(501).json({
            success: false,
            message: `Falta la implementacion del formulario para registro`
        });
    };
    static getUserById = (req, res) => {
        const { id } = req.params;
        res.status(501).json({
            success: false,
            message: `Usuario no encontrado: ${id}`
        });
    };
    static updateUser = (req, res) => {
        const { id } = req.params;
        res.status(501).json({
            success: false,
            message: `Usuario no encontrado para actualizar: ${id}`
        });
    };
    static deleteUser = (req, res) => {
        const { id } = req.params;
        res.status(501).json({
            success: false,
            message: `Usuario no encontrado para eliminar: ${id}`
        });
    };
}
exports.UsuariosController = UsuariosController;
