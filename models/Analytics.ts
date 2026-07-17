import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAnalytics extends Document {
  ipAddress?: string;
  userAgent?: string;
  deviceType?: string;
  os?: string;
  browser?: string;
  referrer?: string;
  url: string;
  pathname: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AnalyticsSchema = new Schema<IAnalytics>(
  {
    ipAddress: { type: String },
    userAgent: { type: String },
    deviceType: { type: String },
    os: { type: String },
    browser: { type: String },
    referrer: { type: String },
    url: { type: String, required: true },
    pathname: { type: String, required: true },
    utmSource: { type: String },
    utmMedium: { type: String },
    utmCampaign: { type: String },
  },
  { timestamps: true }
);

export const Analytics: Model<IAnalytics> = mongoose.models.Analytics || mongoose.model<IAnalytics>("Analytics", AnalyticsSchema);
