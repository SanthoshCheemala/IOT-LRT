class ErrorHandler extends Error {
    statusCode: number;

    constructor(statusCode: number, message: string) {
        super(message);
        this.statusCode = statusCode;

        // Ensures the error stack trace is captured in the context of this custom error
        Error.captureStackTrace(this, this.constructor);
    }
}

export default ErrorHandler;
