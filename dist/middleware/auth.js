"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = requireAuth;
// Simple placeholder auth middleware (extend with real token validation as needed)
function requireAuth(_req, _res, next) {
    next();
}
