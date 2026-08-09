export default function ChartSkeleton() {
  return (
    <div className="h-40 w-full animate-pulse sm:h-52" aria-hidden="true">
      <div className="flex h-full flex-col justify-end gap-2 rounded-lg bg-white/[0.02] p-2">
        <div className="mx-auto h-full w-full rounded-md bg-white/[0.04]">
          <div className="flex h-full items-end gap-2 p-3">
            {[40, 65, 50, 80, 60, 90, 45].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm bg-accent/10"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
