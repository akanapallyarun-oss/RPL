import { api } from './api';

let mockPlayers = [
  {id:'CR001',fullName:'Arjun Patel',dob:'2008-05-14',gender:'Male',mobile:'9876543210',email:'arjun@example.com',address:'18 Green Avenue',city:'Ahmedabad',state:'Gujarat',pinCode:'380001',role:'Batsman',battingStyle:'Right Handed',bowlingStyle:'Not Applicable',experience:'Advanced',previousTeam:'Ahmedabad Titans',jerseyNumber:'18',jerseySize:'L',tournamentName:'Premier Cricket League',ageCategory:'U-19',registrationDate:'2026-12-01',previousParticipation:'Yes',status:'Approved'},
  {id:'CR002',fullName:'Meera Shah',dob:'2012-08-22',gender:'Female',mobile:'9825012345',email:'meera@example.com',address:'42 Cricket Road',city:'Rajkot',state:'Gujarat',pinCode:'360001',role:'Bowler',battingStyle:'Right Handed',bowlingStyle:'Right Arm Fast',experience:'Intermediate',previousTeam:'Saurashtra Juniors',jerseyNumber:'7',jerseySize:'M',tournamentName:'Youth Cup',ageCategory:'U-16',registrationDate:'2026-12-04',previousParticipation:'No',status:'Pending'},
  {id:'CR003',fullName:'Kabir Singh',dob:'2005-03-10',gender:'Male',mobile:'9012345678',email:'kabir@example.com',address:'9 Stadium Lane',city:'Vadodara',state:'Gujarat',pinCode:'390001',role:'All-Rounder',battingStyle:'Left Handed',bowlingStyle:'Left Arm Spin',experience:'Professional',previousTeam:'Vadodara Kings',jerseyNumber:'21',jerseySize:'XL',tournamentName:'Premier Cricket League',ageCategory:'Open',registrationDate:'2026-12-06',previousParticipation:'Yes',status:'Approved'},
  {id:'CR004',fullName:'Riya Desai',dob:'2014-11-02',gender:'Female',mobile:'9987654321',email:'riya@example.com',address:'55 Lake View',city:'Surat',state:'Gujarat',pinCode:'395007',role:'Wicket Keeper',battingStyle:'Right Handed',bowlingStyle:'Not Applicable',experience:'Beginner',previousTeam:'',jerseyNumber:'12',jerseySize:'S',tournamentName:'Youth Cup',ageCategory:'U-14',registrationDate:'2026-12-09',previousParticipation:'No',status:'Rejected'}
];

const nextId = () => {
  const max = mockPlayers.reduce((n, p) => Math.max(n, Number(p.id.replace('CR','')) || 0), 0);
  return `CR${String(max + 1).padStart(3,'0')}`;
};

export const playerService = {
  async list() {
    if (api.configured) return api.get('/players');
    throw new Error('Google Sheets backend is not configured. Add VITE_GOOGLE_SHEETS_API to .env.local.');
  },
  async create(payload) {
    if (api.configured) return api.post('/players', payload);
    throw new Error('Google Sheets backend is not configured. Add VITE_GOOGLE_SHEETS_API to .env.local and restart the localhost server.');
  },
  async update(id, payload) {
    if (api.configured) return api.put(`/players/${id}`, payload);
    throw new Error('Google Sheets backend is not configured. Add VITE_GOOGLE_SHEETS_API to .env.local.');
  },
  async remove(id) {
    if (api.configured) return api.delete(`/players/${id}`);
    throw new Error('Google Sheets backend is not configured. Add VITE_GOOGLE_SHEETS_API to .env.local.');
  },
  async setStatus(id, status) {
    return this.update(id, { status });
  }
};
