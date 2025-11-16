import React, { useEffect, useState } from 'react';
import API from '../api';

export default function NotesSection({ videoId }){
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');

  useEffect(()=>{
    if (!videoId) return;
    API.get(`/api/notes/${videoId}`).then(res=>setNotes(res.data.notes || [])).catch(()=>{});
  }, [videoId]);

  function add(){
    if (!text) return;
    API.post('/api/notes/add', { videoId, text }).then(res=>{ setNotes(res.data.notes); setText(''); }).catch(()=>{})
  }

  function del(i){
    API.delete(`/api/notes/${videoId}/${i}`).then(res=>setNotes(res.data.notes)).catch(()=>{})
  }

  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="font-semibold mb-2">Notes</h3>
      <div className="mb-3">
        <textarea value={text} onChange={e=>setText(e.target.value)} className="w-full p-2 border" rows={4} />
        <div className="mt-2">
          <button onClick={add} className="px-3 py-2 bg-indigo-600 text-white">Add note</button>
        </div>
      </div>

      <div className="space-y-2">
        {notes.map((n, idx) => (
          <div key={idx} className="p-2 border rounded flex justify-between items-start">
            <div>{n.text}</div>
            <button onClick={()=>del(idx)} className="text-red-600">Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}
