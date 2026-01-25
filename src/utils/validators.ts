export function requireFields<T extends Record<string, any>>(payload: T, fields: (keyof T)[]): string | null {
    for (const field of fields) {
        if (payload[field] === undefined || payload[field] === null || payload[field] === '') {
            return `${String(field)} is required`;
        }
    }
    return null;
}
