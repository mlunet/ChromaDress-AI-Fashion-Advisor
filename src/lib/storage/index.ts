import "server-only";

import {
  DeleteObjectCommand,
  GetObjectCommand,
  NoSuchKey,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { env } from "@/lib/env";

const client = new S3Client({
  region: "auto",
  endpoint: `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: env.R2_ACCESS_KEY_ID,
    secretAccessKey: env.R2_SECRET_ACCESS_KEY,
  },
});

export async function uploadImage(
  key: string,
  body: Uint8Array,
  contentType = "image/jpeg",
): Promise<void> {
  await client.send(
    new PutObjectCommand({
      Bucket: env.R2_BUCKET,
      Key: key,
      Body: body,
      ContentType: contentType,
    }),
  );
}

export async function getImage(key: string): Promise<{
  body: ReadableStream;
  contentType: string;
} | null> {
  try {
    const response = await client.send(
      new GetObjectCommand({
        Bucket: env.R2_BUCKET,
        Key: key,
      }),
    );

    const body = response.Body?.transformToWebStream();

    if (!body) {
      return null;
    }

    return {
      body,
      contentType: response.ContentType ?? "image/jpeg",
    };
  } catch (error) {
    if (error instanceof NoSuchKey) {
      return null;
    }

    throw error;
  }
}

export async function deleteImage(key: string): Promise<void> {
  await client.send(
    new DeleteObjectCommand({
      Bucket: env.R2_BUCKET,
      Key: key,
    }),
  );
}
