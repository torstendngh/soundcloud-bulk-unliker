import crypto from "crypto";

export function randomString(bytes = 32): string {
    return crypto.randomBytes(bytes).toString("base64url");
}

function sha256(buffer: string): Buffer {
    return crypto.createHash("sha256").update(buffer).digest();
}

export function codeChallengeS256(verifier: string): string {
    return Buffer.from(sha256(verifier)).toString("base64url");
}