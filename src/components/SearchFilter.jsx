import { Download, Search, SlidersHorizontal } from 'lucide-react';
export default function SearchFilter({search,setSearch,role,setRole,category,setCategory,onExport}) {
  return <div className="table-toolbar">
    <div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name, ID or city..."/></div>
    <div className="filter-row"><span><SlidersHorizontal size={17}/></span>
      <select value={role} onChange={e=>setRole(e.target.value)}><option value="">All roles</option>{['Batsman','Bowler','All-Rounder','Wicket Keeper'].map(v=><option key={v}>{v}</option>)}</select>
      <select value={category} onChange={e=>setCategory(e.target.value)}><option value="">All T-shirt sizes</option>{['XS','S','M','L','XL','XXL','XXXL'].map(v=><option key={v}>{v}</option>)}</select>
      <button className="btn outline" onClick={onExport}><Download size={17}/> Export Excel</button>
    </div>
  </div>;
}
