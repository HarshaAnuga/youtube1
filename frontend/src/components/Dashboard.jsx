import React, { useState } from 'react';
import VideoInfo from './VideoInfo';
import EditVideoForm from './EditVideoForm';
import CommentsSection from './CommentsSection';
import NotesSection from './NotesSection';

export default function Dashboard() {
  const [videoId, setVideoId] = useState('');
  const [submittedId, setSubmittedId] = useState('');

  function extractVideoId(url) {
    try {
      const u = new URL(url);
      if (u.searchParams.get('v')) return u.searchParams.get('v');
      const parts = u.pathname.split('/');
      return parts.pop();
    } catch (err) {
      return url;
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const id = extractVideoId(videoId.trim());
    setSubmittedId(id);
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input value={videoId} onChange={e=>setVideoId(e.target.value)} placeholder="Paste YouTube URL or ID" className="flex-1 p-2 border" />
        <button className="px-4 py-2 bg-blue-600 text-white">Load</button>
      </form>

      {submittedId && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <VideoInfo videoId={submittedId} />
            <EditVideoForm videoId={submittedId} />
            <CommentsSection videoId={submittedId} />
          </div>
          <div>
            <NotesSection videoId={submittedId} />
          </div>
        </div>
      )}
    </div>
  )
}
