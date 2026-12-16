import "dotenv/config"
import { S3Client } from "@aws-sdk/client-s3";
import { uploadToS3 } from "./utils/uploadToS3.js"
import { getFromS3 } from "./utils/getFromS3.js"

console.log("region:", process.env.AWS_REGION, "| bucket:", process.env.AWS_BUCKET_NAME,
  "| key id set:", !!process.env.AWS_ACCESS_KEY_ID, "| secret set:", !!process.env.AWS_SECRET_KEY)
try {
  await uploadToS3("test.txt", Buffer.from("hello"), "text/plain")
  console.log("UPLOAD OK")
  console.log(await getFromS3("test.txt", 600))
} catch (e) {
  console.log("FAILED:", e.name, "-", e.message)
}