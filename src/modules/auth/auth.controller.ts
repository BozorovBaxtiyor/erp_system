import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { LoginSwagger } from 'src/common/swagger/auth.swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @LoginSwagger()
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
}
