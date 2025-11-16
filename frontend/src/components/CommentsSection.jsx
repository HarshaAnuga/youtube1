import React, { useEffect, useState } from 'react';
import API from '../api';

export default function CommentsSection({ videoId }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');

  function loadComments(){
    API.get(`/api/youtube/video/${videoId}/comments`).then(res=>setComments(res.data)).catch(()=>{});
  }

  useEffect(()=>{ if (videoId) loadComments(); }, [videoId]);

  function postComment(){
    if (!newComment) return;
    API.post('/api/youtube/comment', { videoId, text: newComment }).then(()=>{
      setNewComment(''); loadComments();
    }).catch(e=>alert('Error posting'));
  }

  function reply(parentId, text){
    API.post('/api/youtube/comment/reply', { parentId, text }).then(()=>loadComments()).catch(()=>alert('Error'));
  }

  function deleteComment(id){
    API.delete(`/api/youtube/comment/${id}`).then(()=>loadComments()).catch(()=>alert('Error'));
  }

  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="font-semibold mb-2">Comments</h3>
      <div className="mb-3 flex gap-2">
        <input className="flex-1 p-2 border" value={newComment} onChange={e=>setNewComment(e.target.value)} placeholder="Write a comment" />
        <button className="px-3 py-2 bg-blue-600 text-white" onClick={postComment}>Post</button>
      </div>

      <div className="space-y-3">
        {comments.map(ct => {
          const top = ct.snippet.topLevelComment.snippet;
          return (
            <div key={ct.id} className="border p-2 rounded">
              <div className="flex justify-between">
                <div><strong>{top.authorDisplayName}</strong> · <span className="text-sm text-gray-600">{top.publishedAt}</span></div>
                <div>
                  <button onClick={()=>{ if (confirm('Delete this comment?')) deleteComment(top.parentId || top.authorChannelId) }} className="text-sm text-red-600">Delete</button>
                </div>
              </div>
              <p className="mt-1">{top.textOriginal}</p>

              <div className="mt-2">
                <ReplyBox parentId={ct.snippet.topLevelComment.id} onReply={(t)=>reply(ct.snippet.topLevelComment.id, t)} />
                {ct.replies?.comments?.map(r => (
                  <div key={r.id} className="ml-4 mt-2 p-2 bg-gray-50 rounded">
                    <div className="text-sm"><strong>{r.snippet.authorDisplayName}</strong></div>
                    <div className="text-sm">{r.snippet.textOriginal}</div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function ReplyBox({ parentId, onReply }){
  const [text, setText] = useState('');
  return (
    <div className="flex gap-2 mt-2">
      <input value={text} onChange={e=>setText(e.target.value)} placeholder="Write a reply" className="flex-1 p-2 border" />
      <button onClick={()=>{ if (text.trim()){ onReply(text); setText('') } }} className="px-3 py-1 bg-gray-200">Reply</button>
    </div>
  )
}
