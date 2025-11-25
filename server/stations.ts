import { Elysia } from "elysia";
import { db } from "@/db";
import { stations } from "@/db/schema";
import { desc } from "drizzle-orm";
import { unstable_cache } from "next/cache";

// cached stations
const getStationsCached = unstable_cache(
  async () => {
    const rawData = await db.query.stations.findMany({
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
      where: (stations, { eq, and }) => {
        return and(eq(stations.isDeleted, false), eq(stations.isActive, true));
      },
    });

    console.log(
      "🔥 [DB HIT] Đang query Database thật...",
      new Date().toISOString()
    );

    // Filter out deleted relations in application code
    return rawData
      .filter((station) => !station.province?.isDeleted)
      .map((station) => ({
        ...station,
        contacts: station.contacts?.filter((c) => !c.isDeleted) || [],
        supplies:
          station.supplies
            ?.filter((s) => !s.type?.isDeleted)
            .map((s) => ({
              ...s,
              type: s.type!,
            })) || [],
      }));
  },
  ["stations-list"], // Key defined cache
  {
    revalidate: 60, // only request to DB maximum once every 60 seconds
    tags: ["stations"],
  }
);

// get all stations
export const stationsRouter = new Elysia({ prefix: "/stations" }).get(
  "/",
  async () => {
    try {
      const data = await getStationsCached();

      return {
        success: true,
        data: data,
      };
    } catch (error) {
      console.error("Error fetching stations:", error);
      return { success: false, message: "Lỗi hệ thống khi tải dữ liệu" };
    }
  }
);
