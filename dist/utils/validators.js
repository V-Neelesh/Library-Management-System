"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireFields = requireFields;
function requireFields(payload, fields) {
    for (const field of fields) {
        if (payload[field] === undefined || payload[field] === null || payload[field] === '') {
            return `${String(field)} is required`;
        }
    }
    return null;
}
