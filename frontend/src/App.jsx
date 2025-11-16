import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import API from './api';

export default function App() {
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    API.get('/auth/tokens').then(res => {
      if (res.data.tokens) setAuthed(true);
    }).catch(()=>{});
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="max-w-5xl mx-auto mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">YouTube Mini Dashboard</h1>
        <div>
          {authed ? (
            <a className="btn" href="/">Signed in</a>
          ) : (
            <a className="btn" href={`http://localhost:4000/auth/login`}>Sign in with Google</a>
          )}
        </div>
      </header>
      <main className="max-w-5xl mx-auto">
        <Dashboard authed={authed} />
      </main>
    </div>
  )
}
