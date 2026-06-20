import mongoose from "mongoose";
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const schema = new mongoose.Schema(
  { name: String, logo: String, logo_height: { type: Number, default: 70 },
    sort_order: { type: Number, default: 0 },
    is_active: { type: Boolean, default: true }, is_deleted: { type: Boolean, default: false } },
  { timestamps: true }
);
const ClientLogo = mongoose.models.ClientLogo ?? mongoose.model("ClientLogo", schema);

const CLIENTS = [
  { name: "Baklol Store",        logo: "/images/client/1.webp", logo_height: 82,  sort_order: 1 },
  { name: "Shaadi Biodata Maker",logo: "/images/client/2.webp", logo_height: 104, sort_order: 2 },
  { name: "Dream Den Realty",    logo: "/images/client/3.webp", logo_height: 78,  sort_order: 3 },
  { name: "Cjp Member",         logo: "/images/client/4.webp", logo_height: 70,  sort_order: 4 },
  { name: "Rail One",            logo: "/images/client/5.webp", logo_height: 74,  sort_order: 5 },
  { name: "Kobra Store",         logo: "/images/client/6.webp", logo_height: 60,  sort_order: 6 },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI!);
  console.log("Connected to MongoDB");
  const inserted = await ClientLogo.insertMany(
    CLIENTS.map((c) => ({ ...c, is_active: true, is_deleted: false }))
  );
  console.log(`✓ Inserted ${inserted.length} client logos`);
  await mongoose.disconnect();
}
seed().catch((e) => { console.error(e); process.exit(1); });
