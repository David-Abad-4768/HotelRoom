import { Storage } from "@google-cloud/storage";
import { v4 as uuidv4 } from "uuid";

const storage = new Storage({
  projectId: "tu-id-de-proyecto",
});

const bucketName = "qatufinnisimo";
const bucket = storage.bucket(bucketName);

export const uploadFile = async (localFilePath) => {
  const photoId = uuidv4();
  const objectName = `photos/${photoId}`;

  await bucket.upload(localFilePath, {
    destination: objectName,
    resumable: false,
  });

  const imageUrl = `https://storage.googleapis.com/${bucketName}/${objectName}`;
  return { photoId, imageUrl };
};
