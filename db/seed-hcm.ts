// db/seed-hcm.ts
import { db } from "./index";
import {
  provinces,
  supplyTypes,
  users,
  stations,
  stationSupplies,
  stationContacts,
} from "./schema";
import { eq } from "drizzle-orm";
import { uuidv7 } from "uuidv7";

// --- DỮ LIỆU TP.HCM (Đã thêm ảnh riêng cho từng trạm) ---
const hcmStationsData = [
  {
    name: "Ủy ban MTTQ Việt Nam TP.HCM",
    address: "55 Mạc Đĩnh Chi, phường Tân Định, Quận 1, TP.HCM",
    contact: "Anh Kỳ Nam",
    phone: "0939268468",
    note: "Nhận tiền & Hàng hóa trực tiếp. TK VNĐ: 000870406009898 (Saigonbank)",
    // 👇 Ảnh riêng cho trạm này
    image_url: [
      "https://res.cloudinary.com/dmhjgnymn/image/upload/v1764067317/lvxry1yw31q9ibjqymlt.jpg",
    ],
  },
  {
    name: "Trung tâm Công tác xã hội TP.HCM",
    address: "5 Đinh Tiên Hoàng, phường Đa Kao, Quận 1, TP.HCM",
    contact: "Anh Dương",
    phone: "0903765409",
    note: "Tiếp nhận hàng cứu trợ.",
    image_url: [
      "https://res.cloudinary.com/dmhjgnymn/image/upload/v1764067345/ginlu8vajpy551kjk3eg.jpg",
    ],
  },
  {
    name: "Ga Metro số 1 - Bến Thành (Đại diện)",
    address: "Nhà ga Bến Thành, Quận 1, TP.HCM",
    contact: "Anh Hoài Đức",
    phone: "0903138465",
    note: "Nhận tại 14 nhà ga tuyến Metro số 1 (Ba Son, Tân Cảng, Suối Tiên...)",
    image_url: [
      "https://res.cloudinary.com/dmhjgnymn/image/upload/v1764067363/snrvgzuzrapvnlmmsywi.jpg",
    ],
  },
  {
    name: "Hội Chữ thập đỏ TP.HCM (Cơ sở 1)",
    address: "201 Nguyễn Thị Minh Khai, phường Nguyễn Cư Trinh, Quận 1, TP.HCM",
    contact: "Văn phòng Hội",
    phone: "02838391271",
    note: "Trụ sở chính.",
    image_url: [
      "https://res.cloudinary.com/dmhjgnymn/image/upload/v1764067415/stqyejuxldllni2usq0j.jpg",
    ],
  },
  {
    name: "Hội Chữ thập đỏ TP.HCM (Cơ sở 2)",
    address: "106 đường 30 Tháng 4, phường Phú Lợi, TP. Thủ Dầu Một (Kho vận)",
    contact: "Văn phòng Hội",
    phone: "02838391271",
    note: "Điểm tập kết hàng hóa.",
    image_url: [
      "https://res.cloudinary.com/dmhjgnymn/image/upload/v1764067443/kktcudhzcglozyj6zu7j.avif",
    ],
  },
  {
    name: "Nhà văn hóa Thanh niên TP.HCM",
    address: "4A Phạm Ngọc Thạch, phường Bến Nghé, Quận 1, TP.HCM",
    contact: "Chị Lâm Thị Thanh Phát",
    phone: "0981875772",
    note: "Hoặc liên hệ anh Song Bình (0352.559.100).",
    image_url: [
      "https://res.cloudinary.com/dmhjgnymn/image/upload/v1764067472/cf0qwjt3fosatyzjtqnf.jpg",
    ],
  },
  {
    name: "Trung tâm Hỗ trợ Thanh niên Khởi nghiệp",
    address: "135 Hai Bà Trưng, phường Bến Nghé, Quận 1, TP.HCM",
    contact: "Anh Nhật Anh",
    phone: "0938147000",
    note: "",
    image_url: [
      "https://res.cloudinary.com/dmhjgnymn/image/upload/v1764067517/yeyva8anfpjxvbfwbms1.jpg",
    ],
  },
  {
    name: "Nhà thiếu nhi TP.HCM",
    address: "36 Lê Quý Đôn, phường Võ Thị Sáu, Quận 3, TP.HCM",
    contact: "Anh Hùng",
    phone: "0919309938",
    note: "",
    image_url: [
      "https://res.cloudinary.com/dmhjgnymn/image/upload/v1764067541/pwfmlq5ktslgacjey0xn.jpg",
    ],
  },
  {
    name: "Cung văn hóa Lao động TP.HCM",
    address: "55B Nguyễn Thị Minh Khai, phường Bến Thành, Quận 1, TP.HCM",
    contact: "Anh Thanh Phát",
    phone: "0981875772",
    note: "Hoặc liên hệ anh Hoàng (0903.762.628).",
    image_url: [
      "https://res.cloudinary.com/dmhjgnymn/image/upload/v1764067561/jyexnnptrvv5679qbxqw.jpg",
    ],
  },
  {
    name: "Trung tâm Thanh niên Công nhân (Sadeco)",
    address: "Khu lưu trú công nhân Sadeco, Bùi Văn Ba, Tân Thuận Đông, Quận 7",
    contact: "Anh Phong",
    phone: "0919705788",
    note: "Lô X01 - 6.",
    image_url: [
      "https://res.cloudinary.com/dmhjgnymn/image/upload/v1764067586/uri4kvg2ybn8dkg1dgze.jpg",
    ],
  },
  {
    name: "Nhà văn hóa Sinh viên TP.HCM (Khu ĐHQG)",
    address: "Quảng Trường Sáng Tạo, đường Lưu Hữu Phước, Đông Hòa, Dĩ An",
    contact: "Chị My",
    phone: "0919695827",
    note: "Khu đô thị Đại học Quốc gia TP.HCM.",
    image_url: [
      "https://res.cloudinary.com/dmhjgnymn/image/upload/v1764067594/gwyp3xlotkq9piqlvntk.jpg",
    ],
  },
];

async function main() {
  console.log("➕ Bắt đầu thêm dữ liệu TP.HCM (Append Only)...");

  // 1. Lấy ID Admin hiện có
  const adminUser = await db.query.users.findFirst({
    where: eq(users.role, "ADMIN"),
  });

  if (!adminUser) {
    console.error("❌ Không tìm thấy Admin user nào để gán quyền tạo trạm.");
    process.exit(1);
  }
  const creatorId = adminUser.id;

  // 2. Kiểm tra và tạo Tỉnh "Hồ Chí Minh"
  let hcmProvince = await db.query.provinces.findFirst({
    where: eq(provinces.slug, "ho-chi-minh"),
  });

  if (!hcmProvince) {
    console.log("✨ Chưa có tỉnh Hồ Chí Minh, đang tạo mới...");
    const [newProvince] = await db
      .insert(provinces)
      .values({ name: "Thành phố Hồ Chí Minh", slug: "ho-chi-minh" })
      .returning();
    hcmProvince = newProvince;
  }
  const provinceId = hcmProvince.id;

  // 3. Kiểm tra Supply Types
  let cashType = await db.query.supplyTypes.findFirst({
    where: eq(supplyTypes.code, "CASH"),
  });

  if (!cashType) {
    console.log("✨ Chưa có loại 'Tiền mặt', đang tạo mới...");
    const [newType] = await db
      .insert(supplyTypes)
      .values({ name: "Tiền mặt", code: "CASH", icon: "💵", unit: "VNĐ" })
      .returning();
    cashType = newType;
  }

  const foodType = await db.query.supplyTypes.findFirst({
    where: eq(supplyTypes.code, "FOOD"),
  });

  // 4. Thêm các trạm mới
  console.log(`🚀 Đang thêm ${hcmStationsData.length} trạm vào hệ thống...`);

  for (const data of hcmStationsData) {
    const stationId = uuidv7();

    // Insert Station
    await db.insert(stations).values({
      id: stationId,
      provinceId: provinceId,
      createdBy: creatorId,
      name: data.name,
      status: "RED",
      addressDetail: data.address,
      suppliesNeeds: data.note || "Tiếp nhận hàng hóa cứu trợ",
      image_url: data.image_url,
      verified: true,
      isActive: true,
    });

    // Insert Contact
    await db.insert(stationContacts).values({
      id: uuidv7(),
      stationId: stationId,
      name: data.contact,
      phoneNumber: data.phone,
      isPrimary: true,
    });

    // Insert Supplies (Giữ nguyên logic cũ)
    if (cashType) {
      await db.insert(stationSupplies).values({
        stationId: stationId,
        supplyTypeId: cashType.id,
        status: "CRITICAL",
        quantityEst: "Tùy tâm",
        note: "Chuyển khoản hoặc tiền mặt",
      });
    }

    if (foodType) {
      await db.insert(stationSupplies).values({
        stationId: stationId,
        supplyTypeId: foodType.id,
        status: "CRITICAL",
        quantityEst: "Không giới hạn",
        note: "Nhu yếu phẩm các loại",
      });
    }
  }

  console.log("✅ Đã thêm dữ liệu TP.HCM thành công! (Dữ liệu cũ vẫn an toàn)");
  process.exit(0);
}

main().catch((err) => {
  console.error("❌ Có lỗi khi thêm dữ liệu:", err);
  process.exit(1);
});
