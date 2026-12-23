const EmptyState = ({ Icon, text, children }) => (
  <div className="card flex flex-col items-center px-6 py-14 text-center">
    <span className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-green-50 text-green-700"><Icon className="h-6 w-6" /></span>
    <p className="max-w-md text-gray-600">{text}</p>
    {children && <div className="mt-5 flex flex-wrap justify-center gap-3">{children}</div>}
  </div>
);
export default EmptyState;
