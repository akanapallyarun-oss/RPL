import { ChevronLeft, ChevronRight, Eye, Pencil, Trash2 } from 'lucide-react';

export default function PlayerTable({players,page,setPage,totalPages,onView,onEdit,onDelete}) {
  return <>
    <div className="table-wrap"><table><thead><tr><th>Player ID</th><th>Player Name</th><th>Jersey Name</th><th>Contact</th><th>Role</th><th>Jersey No.</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>{players.length ? players.map((player)=>{const name=player.fullName||[player.firstName,player.surname].filter(Boolean).join(' ')||'—';return <tr key={player.id}><td><b className="player-id">{player.id}</b></td><td><b>{name}</b></td><td>{player.jerseyName||'—'}</td><td>{player.contactNumber||player.mobile||'—'}</td><td>{player.role||'—'}</td><td>{player.jerseyNumber||'—'}</td><td><span className={`status ${player.status?.toLowerCase()}`}>{player.status}</span></td><td><div className="action-buttons"><button title="View" onClick={()=>onView(player)}><Eye size={16}/></button><button title="Edit" onClick={()=>onEdit(player)}><Pencil size={16}/></button><button className="danger" title="Delete" onClick={()=>onDelete(player)}><Trash2 size={16}/></button></div></td></tr>}) : <tr><td colSpan="8" className="empty-row">No players found</td></tr>}</tbody>
    </table></div>
    <div className="pagination"><span>Page {page} of {Math.max(totalPages,1)}</span><div><button disabled={page===1} onClick={()=>setPage(page-1)}><ChevronLeft size={17}/></button><button disabled={page>=totalPages} onClick={()=>setPage(page+1)}><ChevronRight size={17}/></button></div></div>
  </>;
}
