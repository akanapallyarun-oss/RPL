import { CheckCircle2, Clock3, Users, UserX } from 'lucide-react';
export default function DashboardCards({players}) {
  const cards=[
    ['Total Players',players.length,Users,'blue'],['Approved',players.filter(p=>p.status==='Approved').length,CheckCircle2,'green'],['Pending',players.filter(p=>p.status==='Pending').length,Clock3,'amber'],['Rejected',players.filter(p=>p.status==='Rejected').length,UserX,'red']
  ];
  return <div className="stat-grid">{cards.map(([label,value,Icon,color])=><div className="stat-card" key={label}><div className={`stat-icon ${color}`}><Icon/></div><div><strong>{value}</strong><span>{label}</span></div></div>)}</div>;
}
