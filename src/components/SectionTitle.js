export default function SectionTitle({ label, title }) {
  return (
    <div className="mb-10">
      <div className="mb-5 flex items-center gap-4">
        <span className="h-10 w-5 rounded bg-brand" />
        <span className="font-semibold text-brand">{label}</span>
      </div>
      <h2 className="text-4xl font-semibold">{title}</h2>
    </div>
  );
}