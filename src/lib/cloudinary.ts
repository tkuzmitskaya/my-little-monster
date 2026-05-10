import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

type UploadImageParams = {
  base64: string;
  folder?: string;
};

export async function uploadImage({
  base64,
  folder = 'my-little-monster',
}: UploadImageParams) {
  const result = await cloudinary.uploader.upload(
    `data:image/png;base64,${base64}`,
    {
      folder,
    },
  );

  return result.secure_url;
}