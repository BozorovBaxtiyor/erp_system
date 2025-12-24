import { Injectable } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  login(loginDto: LoginDto): { access_token: string; user: any } {
    // Bu yerda real authentication logikasi bo'lishi kerak
    // Hozircha mock ma'lumot qaytaramiz
    if (loginDto.username === 'admin' && loginDto.password === 'admin') {
      return {
        access_token: 'mock-jwt-token',
        user: {
          id: '1',
          username: 'admin',
          email: 'admin@example.com',
          role: 'admin',
        },
      };
    }

    throw new Error('Invalid credentials');
  }

  validateToken(token: string): boolean {
    // Bu yerda JWT token validation bo'lishi kerak
    return token === 'mock-jwt-token';
  }
}
