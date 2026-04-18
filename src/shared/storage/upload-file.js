const { PutObjectCommand } = require("@aws-sdk/client-s3");
const s3Client = require("./s3.client");
const { env } = require("../../config");

async function uploadFile({
  key,
  body,
  contentType = "application/octet-stream",
  bucket = env.aws.s3Bucket,
}) {
  if (!bucket) {
    return {
      bucket: "",
      key,
      uploaded: false,
      message: "S3 bucket is not configured",
    };
  }

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    Body: body,
    ContentType: contentType,
  });

  await s3Client.send(command);

  return {
    bucket,
    key,
    uploaded: true,
  };
}

module.exports = {
  uploadFile,
};