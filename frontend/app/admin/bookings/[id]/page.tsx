export default async function AdminBookingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="p-8">
      <h1 className="text-xl font-semibold">Admin · Booking #{id}</h1>
    </div>
  );
}
