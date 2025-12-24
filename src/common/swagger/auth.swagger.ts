import { applyDecorators, HttpStatus } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

export const LoginSwagger = () => {
  return applyDecorators(
    ApiOperation({ summary: 'User login' }),
    ApiResponse({
      status: HttpStatus.OK,
      description: 'Login successful',
      schema: {
        type: 'object',
        properties: {
          access_token: { type: 'string' },
          user: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              username: { type: 'string' },
            },
          },
        },
      },
    }),
    ApiResponse({
      status: HttpStatus.UNAUTHORIZED,
      description: 'Invalid credentials',
    }),
  );
};
