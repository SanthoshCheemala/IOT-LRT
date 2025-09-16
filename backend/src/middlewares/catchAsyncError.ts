import { NextFunction, Request, Response } from "express";

const CatchAsyncError = (theFunc: (req: Request, res: Response, next: NextFunction) => Promise<void>) => {
    return (req: Request, res: Response, next: NextFunction): void => {
        Promise.resolve(theFunc(req, res, next)).catch(next);
    };
};

export default CatchAsyncError;
