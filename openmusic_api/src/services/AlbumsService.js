const { nanoid } = require('nanoid');
const pool = require('../db/pool');
const ClientError = require('../utils/ClientError');
const config = require('../config');

class AlbumsService {
  async addAlbum({ name, year }) {
    const id = `album-${nanoid(16)}`;
    const result = await pool.query(
      'INSERT INTO albums(id, name, year) VALUES($1,$2,$3) RETURNING id',
      [id, name, year],
    );
    return result.rows[0].id;
  }

  async getAlbumById(id) {
    const albumRes = await pool.query('SELECT id,name,year,cover FROM albums WHERE id=$1', [id]);
    const album = albumRes.rows[0];
    if (!album) {
      throw new ClientError('Album tidak ditemukan', 404);
    }

    if (album.cover) {
      album.coverUrl = `http://${config.PUBLIC_HOST}:${config.PORT}/uploads/images/${album.cover}`;
    } else {
      album.coverUrl = null;
    }
    delete album.cover;

    const songsRes = await pool.query(
      'SELECT id,title,performer FROM songs WHERE album_id=$1',
      [id],
    );
    album.songs = songsRes.rows;
    return album;
  }

  async editAlbumById(id, { name, year }) {
    const updated = await pool.query(
      'UPDATE albums SET name=$1,year=$2 WHERE id=$3 RETURNING id',
      [name, year, id],
    );
    if (!updated.rowCount) throw new ClientError('Gagal memperbarui album. Id tidak ditemukan', 404);
  }

  async deleteAlbumById(id) {
    const deleted = await pool.query('DELETE FROM albums WHERE id=$1 RETURNING id', [id]);
    if (!deleted.rowCount) throw new ClientError('Album gagal dihapus. Id tidak ditemukan', 404);
  }

  async addAlbumCover(id, coverUrl) {
    const query = {
      text: 'UPDATE albums SET cover = $1 WHERE id = $2 RETURNING id',
      values: [coverUrl, id],
    };

    const result = await pool.query(query);

    if (!result.rowCount) {
      throw new ClientError('Gagal menambahkan cover. Id tidak ditemukan', 404);
    }
  }

  async verifyAlbumExists(id) {
    const query = {
      text: 'SELECT id FROM albums WHERE id = $1',
      values: [id],
    };

    const result = await pool.query(query);

    if (!result.rows.length) {
      throw new ClientError('Album tidak ditemukan', 404);
    }
  }
}

module.exports = AlbumsService;
