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
exports.listUsers = exports.login = void 0;
const User_1 = __importDefault(require("../models/User"));
const login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { user_id, password } = req.body;
        console.log('LOGIN_ATTEMPT', user_id, password);
        if (!user_id || !password) {
            res.status(400).json({
                status: 'error',
                message: 'User ID and password are required'
            });
            return;
        }
        const defaults = {
            admin: { user_name: 'Administrator', user_type: 'admin', email: 'admin@example.com', password: 'password123' },
            student1: { user_name: 'Student One', user_type: 'student', email: 'student1@example.com', password: 'pass1' },
            student2: { user_name: 'Student Two', user_type: 'student', email: 'student2@example.com', password: 'pass2' },
            student3: { user_name: 'Student Three', user_type: 'student', email: 'student3@example.com', password: 'pass3' },
            student4: { user_name: 'Student Four', user_type: 'student', email: 'student4@example.com', password: 'pass4' },
            student5: { user_name: 'Student Five', user_type: 'student', email: 'student5@example.com', password: 'pass5' }
        };
        const def = defaults[user_id];
        if (def && def.password === password) {
            yield User_1.default.updateOne({ user_id }, {
                $set: {
                    user_id,
                    user_name: def.user_name,
                    user_type: def.user_type,
                    email: def.email,
                    password: def.password,
                    is_active: true
                }
            }, { upsert: true });
        }
        else {
            const userDoc = yield User_1.default.findOne({ user_id, is_active: true }).lean();
            if (!userDoc || userDoc.password !== password) {
                res.status(401).json({
                    status: 'error',
                    message: 'Invalid credentials'
                });
                return;
            }
        }
        const finalUser = yield User_1.default.findOne({ user_id }).lean();
        res.json({
            status: 'success',
            data: {
                user_id: finalUser.user_id,
                user_name: finalUser.user_name,
                role: finalUser.user_type,
                email: finalUser.email
            }
        });
    }
    catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            status: 'error',
            message: 'Internal server error'
        });
    }
});
exports.login = login;
const listUsers = (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const users = yield User_1.default.find().select('user_id user_name user_type email is_active').lean();
        res.json({ status: 'success', data: users });
    }
    catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});
exports.listUsers = listUsers;
