const { env } = require("../../config");

function getFileUrl(key, bucket = env.aws.s3Bucket, region = env.aws.region) {
  if (!bucket || !key) return "";

  return `https://${bucket}.s3.${region}.amazonaws.com/${key}`;
}

module.exports = {
  getFileUrl,
};