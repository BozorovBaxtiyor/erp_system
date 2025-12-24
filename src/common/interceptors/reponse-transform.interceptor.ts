import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// Response wrapper interface
interface ApiResponse<T = any> {
  data: T;
  status: 'success' | 'error';
  timestamp: string;
  statusCode: number;
  message?: string;
}

interface TypedResponse extends Response {
  statusCode: number;
}

interface TypedRequest extends Request {
  method: string;
  url: string;
}

@Injectable()
export class ResponseTransformInterceptor<T> implements NestInterceptor<
  T,
  ApiResponse<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<ApiResponse<T>> {
    const response = context.switchToHttp().getResponse<TypedResponse>();
    const request = context.switchToHttp().getRequest<TypedRequest>();

    return next.handle().pipe(
      map((data) => ({
        data,
        status:
          response.statusCode >= 200 && response.statusCode < 300
            ? 'success'
            : 'error',
        timestamp: new Date().toISOString(),
        statusCode: response.statusCode,
        message: this.getSuccessMessage(request.method),
      })),
    );
  }

  private getSuccessMessage(method: string): string {
    const methodMessages: Record<string, string> = {
      GET: 'Data retrieved successfully',
      POST: 'Resource created successfully',
      PUT: 'Resource updated successfully',
      PATCH: 'Resource updated successfully',
      DELETE: 'Resource deleted successfully',
    };

    return methodMessages[method] || 'Operation completed successfully';
  }
}
