declare global {
    namespace Express {
        interface Request {
            user?: { id: string; role: string };  // Extend the Request interface to include the user object
        }
    }
}
export { };
