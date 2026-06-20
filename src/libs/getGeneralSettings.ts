import { unstable_noStore as noStore } from "next/cache";
import { dbConnect } from "@/src/libs/dbConnect";
import { GeneralSettings } from "@/src/admin/models/GeneralSettings";

export interface SiteSettings {
  phone:     string;
  email:     string;
  address:   string;
  whatsapp:  string;
  instagram: string;
  linkedin:  string;
  facebook:  string;
  twitter:   string;
  youtube:   string;
}

const DEFAULTS: SiteSettings = {
  phone:     "",
  email:     "",
  address:   "",
  whatsapp:  "",
  instagram: "",
  linkedin:  "",
  facebook:  "",
  twitter:   "",
  youtube:   "",
};

export async function getGeneralSettings(): Promise<SiteSettings> {
  noStore();
  try {
    await dbConnect();
    const doc = await GeneralSettings.findOne().lean();
    if (!doc) return DEFAULTS;
    return {
      phone:     doc.phone     ?? "",
      email:     doc.email     ?? "",
      address:   doc.address   ?? "",
      whatsapp:  doc.whatsapp  ?? "",
      instagram: doc.instagram ?? "",
      linkedin:  doc.linkedin  ?? "",
      facebook:  doc.facebook  ?? "",
      twitter:   doc.twitter   ?? "",
      youtube:   doc.youtube   ?? "",
    };
  } catch {
    return DEFAULTS;
  }
}
