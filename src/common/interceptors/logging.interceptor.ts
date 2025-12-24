import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Request } from 'express';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

// Define interfaces for type safety
interface RequestUser {
  id?: string | number;
  email?: string;
  role?: string;
}

// Extend Express Request instead of creating a separate interface
interface AuthenticatedRequest extends Request {
  user?: RequestUser;
}

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept<T>(context: ExecutionContext, next: CallHandler<T>): Observable<T> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const method: string = request.method;
    const url: string = request.url;
    const now = Date.now();

    // Foydalanuvchi ma'lumotini olish (agar mavjud bo'lsa)
    const user = request.user
      ? request.user.role || request.user.email || request.user.id || 'Unknown'
      : 'Anonymous';

    this.logger.log(`[REQUEST] ${method} ${url} | User: ${user}`);

    return next.handle().pipe(
      tap(() => {
        const ms = Date.now() - now;
        this.logger.log(
          `[RESPONSE] ${method} ${url} | User: ${user} | ${ms}ms`,
        );
      }),
    );
  }
}
