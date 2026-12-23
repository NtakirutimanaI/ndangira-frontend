export const LoadingSpinner = () => (
  <div role="status" aria-label="Loading" className="flex h-64 items-center justify-center">
    <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-green-100 border-t-green-700" />
  </div>
);

export const CardSkeletons = ({ count = 4 }) => Array.from({ length: count }, (_, i) => (
  <div key={i} aria-hidden="true" className="card animate-pulse overflow-hidden">
    <div className="h-48 bg-gray-200" />
    <div className="space-y-3 p-5">
      <div className="mx-auto h-5 w-2/3 rounded bg-gray-200" />
      <div className="mx-auto h-4 w-1/2 rounded bg-gray-100" />
      <div className="h-11 rounded-full bg-gray-100" />
    </div>
  </div>
));
