import { Elysia } from "elysia";
import { db } from "@/db";
import { stations } from "@/db/schema";
import { desc } from "drizzle-orm";

// get all stations
export const stationsRouter = new Elysia({ prefix: "/stations" }).get(
  "/",
  async () => {
    try {
      const data = await db.query.stations.findMany({
        with: {
          province: true,
          contacts: true,
          supplies: {
            with: {
              type: true,
            },
          },
        },
        orderBy: [desc(stations.status), desc(stations.updatedAt)],
        where: (stations, { eq }) => {
          return eq(stations.isDeleted, false);
        },
      });

      return {
        success: true,
        data: data,
      };
    } catch (error) {
      console.error("❌ Error fetching stations:", error);
      return { success: false, message: "Lỗi hệ thống khi tải dữ liệu" };
    }
  }
);
