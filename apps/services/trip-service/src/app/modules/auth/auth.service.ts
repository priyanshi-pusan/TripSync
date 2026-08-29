import bcrypt from 'bcrypt';
import { authRepository } from './auth.repository';
import { findUserByEmail } from './auth.repository'
import {
  generateAccessToken,
  generateRefreshToken,
} from './jwt';

export async function register(
  name: string,
  email: string,
  password: string
) {
  const existing = await authRepository.findByEmail(email);

  if (existing) {
    throw new Error('Email already exists');
  }

  const passwordHash = await bcrypt.hash(password, 10);

  return authRepository.create({
    name,
    email,
    passwordHash,
  });
}

export const login = async (
    email: string,
    password: string
  ) => {
    const user = await findUserByEmail(email);
    console.log(user); //for debugging
  
    if (!user) {
      throw new Error('Invalid credentials');
    }
    console.log('Incoming password:', password); //for debugging
    console.log('Stored hash:', user.passwordHash);

    const validPassword = await bcrypt.compare(
      password,
      user.passwordHash!
    );

    console.log('Password matches:', validPassword); //for debugging
  
    if (!validPassword) {
      throw new Error('Invalid credentials');
    }
  
    const payload = {
      userId: user.id,
      email: user.email,
    };
  
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);
  
    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  };