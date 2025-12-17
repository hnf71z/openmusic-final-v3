const Hapi = require('@hapi/hapi');
const Jwt = require('@hapi/jwt');
const Inert = require('@hapi/inert');
const path = require('path');
const config = require('./config');

// Services
const AlbumsService = require('./services/AlbumsService');
const SongsService = require('./services/SongsService');
const UsersService = require('./services/UsersService');
const AuthenticationsService = require('./services/AuthenticationsService');
const CollaborationsService = require('./services/CollaborationsService');
const PlaylistsService = require('./services/PlaylistsService');
const StorageService = require('./services/StorageService');
const LikesService = require('./services/LikesService');
const CacheService = require('./services/CacheService');
const ProducerService = require('./services/ProducerService');

// Plugins
const albums = require('./api/albums');
const songs = require('./api/songs');
const users = require('./api/users');
const authentications = require('./api/authentications');
const playlists = require('./api/playlists');
const collaborations = require('./api/collaborations');
const _exports = require('./api/exports');

// Validators
const { albumPayloadSchema } = require('./api/albums/validator');
const { songPayloadSchema } = require('./api/songs/validator');
const UsersValidator = require('./validator/users');
const AuthenticationsValidator = require('./validator/authentications');
const PlaylistsValidator = require('./validator/playlists');
const CollaborationsValidator = require('./validator/collaborations');
const UploadsValidator = require('./validator/uploads');
const ExportsValidator = require('./validator/exports');

// Tokenize & Errors
const TokenManager = require('./tokenize/TokenManager');
const ClientError = require('./utils/ClientError');

const init = async () => {
  const cacheService = new CacheService();
  const albumsService = new AlbumsService();
  const songsService = new SongsService();
  const usersService = new UsersService();
  const authenticationsService = new AuthenticationsService();
  const collaborationsService = new CollaborationsService();
  const playlistsService = new PlaylistsService(collaborationsService);
  const storageService = new StorageService();
  const likesService = new LikesService(cacheService);

  const server = Hapi.server({
    port: config.PORT,
    host: config.HOST,
    routes: {
      cors: {
        origin: ['*'],
      },
    },
  });

  // Register JWT Plugin
  await server.register([
    {
      plugin: Jwt,
    },
    {
      plugin: Inert,
    },
  ]);

  // Static file serving
  server.route({
    method: 'GET',
    path: '/uploads/images/{file*}',
    handler: {
      directory: {
        path: path.resolve(__dirname, '../public/uploads/images'),
        redirectToSlash: false,
        index: false,
      },
    },
  });

  // Define JWT Strategy
  server.auth.strategy('openmusicapp_jwt', 'jwt', {
    keys: config.JWT.ACCESS_TOKEN_KEY,
    verify: {
      aud: false,
      iss: false,
      sub: false,
      maxAgeSec: config.JWT.ACCESS_TOKEN_AGE,
    },
    validate: (artifacts) => ({
      isValid: true,
      credentials: {
        id: artifacts.decoded.payload.userId,
      },
    }),
  });

  // Error Handling
  server.ext('onPreResponse', (request, h) => {
    const { response } = request;

    if (response instanceof Error) {
      if (response instanceof ClientError) {
        return h.response({
          status: 'fail',
          message: response.message,
        }).code(response.statusCode);
      }

      if (!response.isServer) {
        return h.continue;
      }

      console.error(response);
      return h.response({
        status: 'error',
        message: 'Maaf, terjadi kegagalan pada server kami.',
      }).code(500);
    }

    return h.continue;
  });

  // Register Plugins
  await server.register([
    {
      plugin: albums,
      options: {
        service: albumsService,
        validator: { albumPayloadSchema },
        storageService,
        uploadsValidator: UploadsValidator,
        likesService,
      },
    },
    {
      plugin: songs,
      options: {
        service: songsService,
        validator: { songPayloadSchema },
      },
    },
    {
      plugin: users,
      options: {
        service: usersService,
        validator: UsersValidator,
      },
    },
    {
      plugin: authentications,
      options: {
        authenticationsService,
        usersService,
        tokenManager: TokenManager,
        validator: AuthenticationsValidator,
      },
    },
    {
      plugin: playlists,
      options: {
        playlistsService,
        songsService,
        validator: PlaylistsValidator,
      },
    },
    {
      plugin: collaborations,
      options: {
        collaborationsService,
        playlistsService,
        usersService,
        validator: CollaborationsValidator,
      },
    },
    {
      plugin: _exports,
      options: {
        producerService: ProducerService,
        playlistsService,
        validator: ExportsValidator,
      },
    },
  ]);

  await server.start();
  console.log(`Server berjalan pada ${server.info.uri}`);
};

init();
