// Central configuration and constants for the app
// Values may be overridden by environment variables (REACT_APP_*)

export const NAVBAR = {
  BASE_WIDTH: 360,
};

export const defaultSettings = {
  themeMode: "light",
  themeLayout: "vertical",
  themeStretch: false,
  themeContrast: "default",
  themeDirection: "ltr",
  themeColorPresets: "default",
};

export const allLangs = [
  { label: "English", value: "en" },
  { label: "Arabic", value: "ar" },
];

export const defaultLang = { label: "English", value: "en" };

export const S3_BUCKET_NAME = process.env.REACT_APP_S3_BUCKET_NAME || "";
export const AWS_S3_REGION = process.env.REACT_APP_AWS_S3_REGION || "us-east-1";

export const AWS_ACCESS_KEY = process.env.REACT_APP_AWS_ACCESS_KEY || "";
export const AWS_SECRET_ACCESS_KEY = process.env.REACT_APP_AWS_SECRET_ACCESS_KEY || "";

export const DEFAULT_PATH = "/app";

export const BASE_URL = process.env.REACT_APP_BASE_URL || "http://localhost:5000";

export default {
  NAVBAR,
  defaultSettings,
  allLangs,
  defaultLang,
  S3_BUCKET_NAME,
  AWS_S3_REGION,
  AWS_ACCESS_KEY,
  AWS_SECRET_ACCESS_KEY,
  DEFAULT_PATH,
  BASE_URL,
};
