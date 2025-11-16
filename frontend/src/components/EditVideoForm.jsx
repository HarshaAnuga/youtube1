import React, { useState, useEffect } from 'react';
import API from '../api';

export default function EditVideoForm({ videoId }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(()=>{
    API.get(`/api/youtube/video/${videoId}`).then(res=>{
      const item = res.data.items?.[0];
      if (item) {
        setTitle(item.snippet.title);
        setDescription(item.snippet.description);
      }
    });
  }, [videoId]);

  function handleSave(e){
    e.preventDefault();
    API.put('/api/youtube/video/edit', { videoId, title, description }).then(()=>alert('Saved')).catch(e=>alert('Error'));
  }

  return (
    <form onSubmit={handleSave} className="p-4 bg-white rounded shadow">
      <h3 className="font-semibold mb-2">Edit Title & Description</h3>
      <input value={title} onChange={e=>setTitle(e.target.value)} className="w-full p-2 border mb-2" />
      <textarea value={description} onChange={e=>setDescription(e.target.value)} className="w-full p-2 border mb-2" rows={4} />
      <button className="px-4 py-2 bg-green-600 text-white">Save changes</button>
    </form>
  )
}
