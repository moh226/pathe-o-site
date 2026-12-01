import { S3Client } from "@aws-sdk/client-s3";

/**
 * Silo est utilisé comme stockage de fichiers compatible S3.
 * Le prototype fonctionne aussi sans Silo : les images de démonstration
 * sont dans public/images. Silo prend le relais dès qu'il est configuré.
 */

const endpoint = process.env.SILO_ENDPOINT ?? "http://localhost:9000";

export const silo = new S3Client({
  region: process.env.SILO_REGION ?? "us-east-1",
  endpoint,
  forcePathStyle: true,
  credentials: {
    accessKeyId: process.env.SILO_ACCESS_KEY ?? "",
    secretAccessKey: process.env.SILO_SECRET_KEY ?? "",
  },
});

export const siloBuckets = {
  public: process.env.SILO_BUCKET_PUBLIC ?? "patheo-public",
  private: process.env.SILO_BUCKET_PRIVATE ?? "patheo-private",
  uploads: process.env.SILO_BUCKET_UPLOADS ?? "patheo-uploads",
};

export const siloConfigured = Boolean(
  process.env.SILO_ENDPOINT &&
    process.env.SILO_ACCESS_KEY &&
    process.env.SILO_SECRET_KEY,
);

/** URL publique d'un objet stocké dans le bucket public. */
export const siloPublicUrl = (key: string) => {
  const base =
    process.env.SILO_PUBLIC_URL ??
    `${endpoint}/${siloBuckets.public}`;
  return `${base.replace(/\/$/, "")}/${key.replace(/^\//, "")}`;
};
