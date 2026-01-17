// Lightweight shim for browser environment to avoid bundling heavy `aws-sdk`.
// The real `getSignedUrl` operation should be performed server-side.

const S3 = {
  // operation, params, callback
  getSignedUrl: (operation, params, cb) => {
    console.warn(
      'S3.getSignedUrl called in browser. Replace this with a server-side presigned URL endpoint.'
    );
    // Call callback with an error so callers can fallback or handle gracefully
    const err = new Error('S3 not configured in browser');
    cb(err, null);
  },
};

export default S3;