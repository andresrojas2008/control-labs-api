"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaUserRepository = void 0;
const roles_1 = require("../auth/roles");
class PrismaUserRepository {
    database;
    constructor(database) {
        this.database = database;
    }
    async findByEmail(email) {
        const user = await this.database.user.findUnique({ where: { email } });
        if (!user) {
            return null;
        }
        if (!(0, roles_1.isUserRole)(user.rol)) {
            throw new Error(`Rol de usuario no reconocido en la base de datos: ${user.rol}`);
        }
        return {
            id: user.id,
            email: user.email,
            nombre: user.nombre,
            rol: user.rol,
            activo: user.activo,
            passwordHash: user.passwordHash
        };
    }
}
exports.PrismaUserRepository = PrismaUserRepository;
