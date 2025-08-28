import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  Request,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * Endpoint para login de usuario
   * @param body { email, password }
   * @returns access_token o error
   */
  @Post('login')
  async login(
    @Body() body: { email: string; password: string },
  ): Promise<{ access_token?: string; error?: string }> {
    const user = await this.authService.validateUser(body.email, body.password);
    if (!user) {
      return {
        error:
          'Credenciales inválidas. El correo o la contraseña son incorrectos. Por favor, verifica tus datos e intenta nuevamente.',
      };
    }
    return this.authService.login(user);
  }

  /**
   * Ejemplo de ruta protegida con JWT
   */
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req: { user: { userId: number; email: string } }): {
    userId: number;
    email: string;
  } {
    return {
      userId: req.user.userId,
      email: req.user.email,
    };
  }
}
