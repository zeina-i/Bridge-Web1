import { statusLabels } from "../../utils/format";
import type { ApplicantStatus } from '../../types';

const colors = {
  pending: 'bg-slate-700 text-cyan-300',
  accepted: 'bg-green-900/40 text-green-300',
  rejected: 'bg-red-900/40 text-red-300',
  interview: 'bg-purple-900/40 text-purple-300'
};

function StatusBadge({ status }: { status: ApplicantStatus }) {
  return <span className={`inline-block px-3 py-1 rounded-lg text-sm ${colors[status]}`}>
    {statusLabels[status]}
  </span>;
}
export default StatusBadge;
