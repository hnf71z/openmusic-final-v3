const autoBind = require('auto-bind');

class AlbumsHandler {
  constructor(service, validator, storageService, uploadsValidator, likesService) {
    this._service = service;
    this._validator = validator;
    this._storageService = storageService;
    this._uploadsValidator = uploadsValidator;
    this._likesService = likesService;

    autoBind(this);
  }

  async postAlbumHandler(request, h) {
    const { error } = this._validator.albumPayloadSchema.validate(request.payload);
    if (error) return h.response({ status: 'fail', message: error.message }).code(400);

    const albumId = await this._service.addAlbum(request.payload);
    return h.response({
      status: 'success', message: 'Album berhasil ditambahkan', data: { albumId },
    }).code(201);
  }

  async getAlbumByIdHandler(request) {
    const album = await this._service.getAlbumById(request.params.id);
    return { status: 'success', data: { album } };
  }

  async putAlbumByIdHandler(request, h) {
    const { error } = this._validator.albumPayloadSchema.validate(request.payload);
    if (error) return h.response({ status: 'fail', message: error.message }).code(400);

    await this._service.editAlbumById(request.params.id, request.payload);
    return { status: 'success', message: 'Album berhasil diperbarui' };
  }

  async deleteAlbumByIdHandler(request) {
    await this._service.deleteAlbumById(request.params.id);
    return { status: 'success', message: 'Album berhasil dihapus' };
  }

  async postUploadImageHandler(request, h) {
    const { cover } = request.payload;
    const { id } = request.params;

    this._uploadsValidator.validateImageHeaders(cover.hapi.headers);

    const filename = await this._storageService.writeFile(cover, cover.hapi);
    await this._service.addAlbumCover(id, filename);

    return h.response({
      status: 'success',
      message: 'Sampul berhasil diunggah',
    }).code(201);
  }

  async postAlbumLikeHandler(request, h) {
    const { id: albumId } = request.params;
    const { id: userId } = request.auth.credentials;

    await this._service.verifyAlbumExists(albumId);
    await this._likesService.verifyLikeExists(userId, albumId);
    await this._likesService.addLike(userId, albumId);

    return h.response({
      status: 'success',
      message: 'Berhasil menyukai album',
    }).code(201);
  }

  async deleteAlbumLikeHandler(request) {
    const { id: albumId } = request.params;
    const { id: userId } = request.auth.credentials;

    await this._service.verifyAlbumExists(albumId);
    await this._likesService.deleteLike(userId, albumId);

    return {
      status: 'success',
      message: 'Berhasil batal menyukai album',
    };
  }

  async getAlbumLikesHandler(request, h) {
    const { id: albumId } = request.params;

    const { cache, count } = await this._likesService.getLikesCount(albumId);

    const response = h.response({
      status: 'success',
      data: {
        likes: count,
      },
    });

    if (cache) {
      response.header('X-Data-Source', 'cache');
    }

    return response;
  }
}

module.exports = AlbumsHandler;
