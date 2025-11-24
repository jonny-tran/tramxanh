// src/db/seed.ts
import { db } from "./index";
import {
  provinces,
  supplyTypes,
  users,
  stations,
  stationSupplies,
  stationContacts,
} from "./schema";
import { uuidv7 } from "uuidv7";

async function main() {
  console.log("🌱 Starting Seed...");

  // 1. Xóa dữ liệu cũ (Clean slate) - Xóa bảng con trước, bảng cha sau
  await db.delete(stationSupplies);
  await db.delete(stationContacts);
  await db.delete(stations);
  await db.delete(users);
  await db.delete(supplyTypes);
  await db.delete(provinces);

  // 2. Insert Master Data: Supply Types
  console.log("📦 Seeding Supply Types...");
  const types = await db
    .insert(supplyTypes)
    .values([
      { name: "Thực phẩm", code: "FOOD", icon: "🍜", unit: "Thùng" },
      { name: "Y tế", code: "MED", icon: "💊", unit: "Hộp" },
      { name: "Quần áo", code: "CLOTHES", icon: "👕", unit: "Bao" },
      { name: "Vật dụng", code: "EQUIPMENT", icon: "🔦", unit: "Cái" },
    ])
    .returning();

  // 3. Insert Master Data: Provinces (Mẫu vài tỉnh miền Bắc)
  console.log("🌏 Seeding Provinces...");
  const provinceList = await db
    .insert(provinces)
    .values([
      { name: "Lào Cai", slug: "lao-cai" },
      { name: "Yên Bái", slug: "yen-bai" },
      { name: "Thái Nguyên", slug: "thai-nguyen" },
      { name: "Tuyên Quang", slug: "tuyen-quang" },
    ])
    .returning();

  // 4. Insert User (Admin)
  console.log("👤 Seeding Admin User...");
  const adminId = uuidv7();
  await db.insert(users).values({
    id: adminId,
    username: "admin",
    passwordHash:
      "$2y$10$kjw/P8NS.nEmTVA75BtLIu2XlWdWHATw8oKaxvXn0ZcDybRHHm3Fi",
    fullName: "Trạm Xanh Admin",
    email: "admin@tramxanh.org",
    role: "ADMIN",
  });

  // 5. Insert Station (Trạm mẫu tại Lào Cai)
  console.log("🏠 Seeding Station...");
  const laoCaiId = provinceList.find((p) => p.slug === "lao-cai")?.id;
  const foodTypeId = types.find((t) => t.code === "FOOD")?.id;
  const medTypeId = types.find((t) => t.code === "MED")?.id;

  if (laoCaiId && foodTypeId && medTypeId) {
    const stationId = uuidv7();

    // Tạo trạm
    await db.insert(stations).values({
      id: stationId,
      provinceId: laoCaiId,
      createdBy: adminId,
      name: "Nhà Văn Hóa Thôn Làng Nủ",
      status: "RED",
      addressDetail: "Thôn Làng Nủ, Xã Phúc Khánh, Huyện Bảo Yên",
      googleMapLink: "https://maps.google.com/?q=...",
      suppliesNeeds: "Cần gấp mì tôm và nước sạch",
    });

    // Tạo nhu cầu chi tiết (Station Supplies)
    await db.insert(stationSupplies).values([
      {
        stationId: stationId,
        supplyTypeId: foodTypeId,
        status: "CRITICAL",
        quantityEst: "500 Thùng",
        note: "Ưu tiên mì ly",
      },
      {
        stationId: stationId,
        supplyTypeId: medTypeId,
        status: "SUFFICIENT",
        quantityEst: "Đã đủ",
        note: "Cảm ơn bà con",
      },
    ]);

    // Tạo liên hệ (Contacts)
    await db.insert(stationContacts).values({
      id: uuidv7(),
      stationId: stationId,
      name: "Chú Bảy",
      phoneNumber: "0912345678",
      jobTitle: "Trưởng thôn",
      isPrimary: true,
    });
  }

  console.log("✅ Seeding Completed!");
  process.exit(0);
}

main().catch((err) => {
  console.error("❌ Seeding Failed:", err);
  process.exit(1);
});
