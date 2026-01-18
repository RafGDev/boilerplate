import { Controller, Post, Body, BadRequestException } from "@nestjs/common";
import { AuthService } from "./auth.service";

class RefreshTokenDto {
  refreshToken: string;
}

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("refresh")
  async refreshToken(@Body() body: RefreshTokenDto) {
    const { refreshToken } = body;

    if (!refreshToken) {
      throw new BadRequestException("Refresh token is required");
    }

    const tokens = await this.authService.refreshAccessToken(refreshToken);

    return {
      token: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

  @Post("logout")
  async logout(@Body() body: RefreshTokenDto) {
    const { refreshToken } = body;

    if (refreshToken) {
      await this.authService.revokeRefreshToken(refreshToken);
    }

    return { success: true };
  }
}
