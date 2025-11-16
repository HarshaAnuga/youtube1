import React, { useEffect, useState } from 'react';
import API from '../api';

export default function VideoInfo({ videoId }) {
  const [data, setData] = useState(null);

  useEffect(()=>{
    API.get(`/api/youtube/video/${videoId}`).then(res=>{
      setData(res.data.items?.[0] || null);
    }).catch(err=>console.error(err));
  }, [videoId]);

  if (!data) return <div>Loading video info...</div>

  const { snippet, statistics } = data;

  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="text-xl font-semibold">{snippet.title}</h2>
      <p className="text-sm text-gray-600">{snippet.description}</p>
      <div className="mt-3 text-sm text-gray-700">Views: {statistics.viewCount || 0} • Likes: {statistics.likeCount || 0}</div>
      <div className="mt-3">
        <iframe title="preview" width="100%" height="250" src={`https://www.youtube.com/embed/${videoId}`} frameBorder="0" allowFullScreen></iframe>
      </div>
    </div>
  )
}
