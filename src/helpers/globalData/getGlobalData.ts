// lib/global-settings.ts
import { cache } from "react";
import { Data } from "@/types/globalTypes";
import { Root } from "@/types/socialMediaTypes";

export type GlobalSettings = Record<string, unknown>;

// ✅ جلب الإعدادات العامة مع fallback
export const getGlobalSettings = cache(async (): Promise<GlobalSettings> => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/global-settings`, {
      next: { revalidate: 3600, tags: ["global-settings"] },
    });

    if (!res.ok) {
      console.error("❌ Failed to fetch global settings:", res.status);
      return { data: { contactInfo: { phones: [], emails: [], addresses: [] } } };
    }

    return res.json();
  } catch (err) {
    console.error("❌ Error fetching global settings:", err);
    return { data: { contactInfo: { phones: [], emails: [], addresses: [] } } };
  }
});

// ✅ بيانات أساسية مع fallback
const globalDataPromise = getGlobalSettings().then(
  (res) => (res as { data: Data }).data
);

export const phoneNumber =
  (await globalDataPromise)?.contactInfo?.phones?.[0]?.number ?? "";
export const email =
  (await globalDataPromise)?.contactInfo?.emails?.[0]?.email ?? "";
export const address =
  `${(await globalDataPromise)?.contactInfo?.addresses?.[0]?.city ?? ""}, ${(await globalDataPromise)?.contactInfo?.addresses?.[0]?.country ?? ""}`;
export const addressAr =
  `${(await globalDataPromise)?.contactInfo?.addresses?.[0]?.cityAr ?? ""}, ${(await globalDataPromise)?.contactInfo?.addresses?.[0]?.countryAr ?? ""}`;

export const getSocialLinks = cache(async (): Promise<Root> => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/global-settings/social-media`,
      {
        next: { revalidate: 3600, tags: ["social-links"] },
      }
    );

    if (!response.ok) {
      console.error("❌ Failed to fetch social links:", response.status);
      return { success: false, message: "Failed to fetch", data: [] };
    }

    return response.json();
  } catch (err) {
    console.error("❌ Error fetching social links:", err);
    return { success: false, message: "Fetch error", data: [] };
  }
});

export const socialLinks = await getSocialLinks();
