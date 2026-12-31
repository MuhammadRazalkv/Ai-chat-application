import { randomUUID } from 'crypto';
import jwt from 'jsonwebtoken';
import { jwtConfig } from '../config/jwt';

class AuthService {
  generateAnonymousToken = () => {
    const userId = randomUUID();

    const token = jwt.sign(
      { userId },
      jwtConfig.secret,
      { expiresIn: jwtConfig.expiresIn }
    );

    return { token, userId };
  };
}

export default AuthService;