import { NextFunction, Request, Response } from 'express';
import { loanService } from '../container';
import { ICreateLoanRequestDTO } from '../dtos/loan.dtos';
import { DomainError } from '../errors/domain.error';

type LoanScopeFilter = {
  instructorId?: string;
  guardaId?: string;
};

export class LoanController {
  private static getScopeFilter(req: Request): LoanScopeFilter {
    if (req.user?.rol === 'INSTRUCTOR') {
      return { instructorId: req.user.id };
    }

    if (req.user?.rol === 'GUARDA') {
      return { guardaId: req.user.id };
    }

    return {};
  }

  private static requireAuthenticatedUser(req: Request) {
    if (!req.user) {
      throw new DomainError('UNAUTHORIZED', 'Debes iniciar sesión para continuar.');
    }

    return req.user;
  }

  public static createLoan = async (
    req: Request<Record<string, string>, unknown, ICreateLoanRequestDTO>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = LoanController.requireAuthenticatedUser(req);
      const loan = await loanService.createLoan({
        ...req.body,
        guardaId: user.id,
      });
      res.status(201).json({ success: true, data: loan });
    } catch (error) {
      next(error);
    }
  };

  public static getLoansByFilter = async (
    req: Request<Record<string, string>, unknown, unknown, { roomId?: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { roomId } = req.query;
      const scope = LoanController.getScopeFilter(req);
      const loans = await loanService.getLoans({
        roomId,
        ...scope,
      });
      res.status(200).json({ success: true, data: loans });
    } catch (error) {
      next(error);
    }
  };

  public static getLoanById = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const scope = LoanController.getScopeFilter(req);
      const loan = await loanService.getLoanDetail(req.params.id, scope);
      res.status(200).json({ success: true, data: loan });
    } catch (error) {
      next(error);
    }
  };

  public static acceptLoanInventory = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = LoanController.requireAuthenticatedUser(req);
      const loan = await loanService.acceptLoan(req.params.id, user.id);
      res.status(200).json({ success: true, data: loan });
    } catch (error) {
      next(error);
    }
  };
}
