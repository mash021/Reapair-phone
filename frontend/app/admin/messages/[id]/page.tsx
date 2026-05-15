export default async function AdminMessageDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="p-8">
      <h1 className="text-xl font-semibold">Admin · Message #{id}</h1>
    </div>
  );
}
