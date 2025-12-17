const AWS = require('aws-sdk');
const config = require('../config');

class S3StorageService {
  constructor() {
    this._S3 = new AWS.S3({
      region: config.S3.REGION,
      accessKeyId: config.S3.ACCESS_KEY_ID,
      secretAccessKey: config.S3.SECRET_ACCESS_KEY,
    });
  }

  writeFile(file, meta) {
    const parameter = {
      Bucket: config.S3.BUCKET_NAME,
      Key: +new Date() + meta.filename,
      Body: file._data,
      ContentType: meta.headers['content-type'],
    };

    return new Promise((resolve, reject) => {
      this._S3.upload(parameter, (error, data) => {
        if (error) {
          return reject(error);
        }
        return resolve(data.Location);
      });
    });
  }
}

module.exports = S3StorageService;
