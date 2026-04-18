export const deleteFile = async (s3Key) => {
  return {
    s3Key,
    deleted: true
  };
};