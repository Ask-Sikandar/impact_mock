"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = loginUser;
exports.__setMockUser = __setMockUser;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';
// In-memory mock user store
const users = {};
function loginUser(email, password) {
    return __awaiter(this, void 0, void 0, function* () {
        const user = users[email.toLowerCase()];
        if (!user) {
            throw new Error('User not found');
        }
        const ok = yield bcryptjs_1.default.compare(password, user.passwordHash);
        if (!ok) {
            throw new Error('Bad credentials');
        }
        const token = jsonwebtoken_1.default.sign({ sub: user.email }, JWT_SECRET, { expiresIn: '1h' });
        return { token };
    });
}
// Helper for other services in this mock module
function __setMockUser(email, passwordHash) {
    users[email.toLowerCase()] = { email, passwordHash };
}
