import { Request, Response, NextFunction} from 'express';
import { register, login} from './auth.service';

export async function registerController(req: Request, res: Response) {
  const { name, email, password } = req.body;

  const user = await register(name, email, password);

  res.status(201).json({
    message: 'User registered successfully',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  });
}

export async function loginController(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const { email, password } = req.body;
  
      const result = await login(email, password);
  
      res.status(200).json({
        message: 'Login successful',
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }
