const autoBind = require('auto-bind');

class SongsHandler {
  constructor(service, validator) {
    this._service = service;
    this._validator = validator;

    autoBind(this);
  }

  async postSongHandler(request, h) {
    const { error } = this._validator.songPayloadSchema.validate(request.payload);
    if (error) return h.response({ status: 'fail', message: error.message }).code(400);

    const songId = await this._service.addSong(request.payload);
    return h.response({
      status: 'success', message: 'Lagu berhasil ditambahkan', data: { songId },
    }).code(201);
  }

  async getSongsHandler(request) {
    const songs = await this._service.getSongs(request.query);
    return { status: 'success', data: { songs } };
  }

  async getSongByIdHandler(request) {
    const song = await this._service.getSongById(request.params.id);
    return { status: 'success', data: { song } };
  }

  async putSongByIdHandler(request, h) {
    const { error } = this._validator.songPayloadSchema.validate(request.payload);
    if (error) return h.response({ status: 'fail', message: error.message }).code(400);

    await this._service.editSongById(request.params.id, request.payload);
    return { status: 'success', message: 'Lagu berhasil diperbarui' };
  }

  async deleteSongByIdHandler(request) {
    await this._service.deleteSongById(request.params.id);
    return { status: 'success', message: 'Lagu berhasil dihapus' };
  }
}

module.exports = SongsHandler;
