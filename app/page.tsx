import { api } from "@/lib/http";
import { StationCard } from "@/components/station-card";

export default async function Home() {
  const { data, error } = await api.stations.get();

  if (error) {
    return (
      <div className="p-10 text-center text-red-500">
        Lỗi kết nối:{" "}
        {error.value ? JSON.stringify(error.value) : "Không xác định"}
      </div>
    );
  }

  const stations = data?.data || [];

  return (
    <main className="container mx-auto p-4 md:p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Danh sách Trạm Xanh</h1>
        <p className="text-muted-foreground">
          Tìm kiếm và liên hệ với các trạm cứu trợ gần bạn
        </p>
      </div>

      {stations.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">Chưa có dữ liệu trạm.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stations.map((station) => (
            <StationCard key={station.id} station={station} />
          ))}
        </div>
      )}
    </main>
  );
}
