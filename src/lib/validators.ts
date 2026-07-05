import { z } from "zod";

export const applicationIdSchema = z
  .string()
  .trim()
  .regex(/^\d{17,20}$/, "Enter a valid Discord Application ID");

export const richPresenceSchema = z.object({
  details: z.string().max(128),
  state: z.string().max(128),
  largeImageKey: z.string().max(64),
  largeImageTooltip: z.string().max(128),
  smallImageKey: z.string().max(64),
  smallImageTooltip: z.string().max(128),
  startTimestamp: z.string(),
  endTimestamp: z.string(),
  partySize: z.number().min(0).max(999),
  partyMax: z.number().min(0).max(999),
  joinSecret: z.string().max(128),
  spectateSecret: z.string().max(128),
  matchSecret: z.string().max(128),
  button1Label: z.string().max(32),
  button1Url: z.string().url().or(z.literal("")),
  button2Label: z.string().max(32),
  button2Url: z.string().url().or(z.literal("")),
});
