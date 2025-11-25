import { api } from "@/lib/http";

type StationsResponse = Awaited<ReturnType<typeof api.stations.get>>;
type SuccessResponse = Extract<
  NonNullable<StationsResponse["data"]>,
  { data: unknown }
>;
export type Station = SuccessResponse["data"][number];

export type StationContact = Station["contacts"][number];
export type StationSupply = Station["supplies"][number];
