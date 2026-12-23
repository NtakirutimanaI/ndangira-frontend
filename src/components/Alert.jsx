import { AlertCircle, CheckCircle2 } from './icons';

export const Alert = ({ type = 'error', message }) => {
  const ok = type === 'success';
  const Icon = ok ? CheckCircle2 : AlertCircle;
  return (
    <div role={ok ? 'status' : 'alert'} className={`mb-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${ok ? 'border-green-200 bg-green-50 text-green-800' : 'border-red-200 bg-red-50 text-red-800'}`}>
      <Icon className="mt-0.5 h-4 w-4" /><span>{message}</span>
    </div>
  );
};
