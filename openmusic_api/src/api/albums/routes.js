const routes = (handler) => [
  { method: 'POST', path: '/albums', handler: (req, h) => handler.postAlbumHandler(req, h) },
  { method: 'GET', path: '/albums/{id}', handler: (req, h) => handler.getAlbumByIdHandler(req, h) },
  { method: 'PUT', path: '/albums/{id}', handler: (req, h) => handler.putAlbumByIdHandler(req, h) },
  { method: 'DELETE', path: '/albums/{id}', handler: (req, h) => handler.deleteAlbumByIdHandler(req, h) },
  {
    method: 'POST',
    path: '/albums/{id}/covers',
    handler: (req, h) => handler.postUploadImageHandler(req, h),
    options: {
      payload: {
        allow: 'multipart/form-data',
        multipart: true,
        output: 'stream',
        maxBytes: 512000,
      },
    },
  },
  {
    method: 'POST',
    path: '/albums/{id}/likes',
    handler: (req, h) => handler.postAlbumLikeHandler(req, h),
    options: {
      auth: 'openmusicapp_jwt',
    },
  },
  {
    method: 'DELETE',
    path: '/albums/{id}/likes',
    handler: (req, h) => handler.deleteAlbumLikeHandler(req, h),
    options: {
      auth: 'openmusicapp_jwt',
    },
  },
  {
    method: 'GET',
    path: '/albums/{id}/likes',
    handler: (req, h) => handler.getAlbumLikesHandler(req, h),
  },
];
module.exports = routes;
