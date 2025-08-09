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
Object.defineProperty(exports, "__esModule", { value: true });
exports.signupController = signupController;
const signup_service_1 = require("../services/signup.service");
function signupController(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const { email, password } = req.body;
            if (!email || !password) {
                res.status(400).json({ error: 'email and password are required' });
                return;
            }
            const result = yield (0, signup_service_1.signupUser)(email, password);
            res.status(201).json(result);
        }
        catch (error) {
            // eslint-disable-next-line no-console
            console.error('Signup error:', error);
            res.status(400).json({ error: 'could not create user' });
        }
    });
}
