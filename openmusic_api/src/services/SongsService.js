const { nanoid } = require('nanoid');
const pool = require('../db/pool');
const ClientError = require('../utils/ClientError');

class SongsService {
  async addSong({
    title, year, performer, genre, duration, albumId,
  }) {
    const id = `song-${nanoid(16)}`;
    const inserted = await pool.query(
      'INSERT INTO songs(id,title,year,performer,genre,duration,album_id) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING id',
      [id, title, year, performer, genre, duration || null, albumId || null],
    );
    return inserted.rows[0].id;
  }

  async getSongs({ title, performer }) {
    let base = 'SELECT id,title,performer FROM songs';
    const conditions = [];
    const values = [];

    if (title) {
      values.push(`%${title.toLowerCase()}%`);
      conditions.push(`LOWER(title) LIKE $${values.length}`);
    }
    if (performer) {
      values.push(`%${performer.toLowerCase()}%`);
      conditions.push(`LOWER(performer) LIKE $${values.length}`);
    }

    if (conditions.length) base += ` WHERE ${conditions.join(' AND ')}`;
    const res = await pool.query(base, values);
    return res.rows;
  }

  async getSongById(id) {
    const res = await pool.query(
      'SELECT id,title,year,performer,genre,duration,album_id AS "albumId" FROM songs WHERE id=$1',
      [id],
    );
    if (!res.rows.length) {
      throw new ClientError('Lagu tidak ditemukan', 404);
    }
    return res.rows[0];
  }

  async editSongById(id, {
    title, year, performer, genre, duration, albumId,
  }) {
    const res = await pool.query(
      'UPDATE songs SET title=$1,year=$2,performer=$3,genre=$4,duration=$5,album_id=$6 WHERE id=$7 RETURNING id',
      [title, year, performer, genre, duration || null, albumId || null, id],
    );
    if (!res.rowCount) throw new ClientError('Gagal memperbarui lagu. Id tidak ditemukan', 404);
  }

  async deleteSongById(id) {
    const res = await pool.query('DELETE FROM songs WHERE id=$1 RETURNING id', [id]);
    if (!res.rowCount) throw new ClientError('Lagu gagal dihapus. Id tidak ditemukan', 404);
  }
}

module.exports = SongsService;
