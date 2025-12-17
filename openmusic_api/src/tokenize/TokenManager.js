const Jwt = require('@hapi/jwt');
const InvariantError = require('../utils/InvariantError');
const config = require('../config');

const TokenManager = {
  generateAccessToken: (payload) => Jwt.token.generate(payload, config.JWT.ACCESS_TOKEN_KEY),
  generateRefreshToken: (payload) => Jwt.token.generate(payload, config.JWT.REFRESH_TOKEN_KEY),
  verifyRefreshToken: (refreshToken) => {
    try {
      const artifacts = Jwt.token.decode(refreshToken);
      Jwt.token.verifySignature(artifacts, config.JWT.REFRESH_TOKEN_KEY);
      const { payload } = artifacts.decoded;
      return payload;
    } catch (error) {
      throw new InvariantError('Refresh token tidak valid');
    }
  },
};

module.exports = TokenManager;
