
import React from 'react';

export default function App() {
  const header = "From Josh to Mintra💕";
  const message = `Happy first monthsary to us my baby☘️❤️😚, It's been 58 days since we met and time flew so fast and I didn't expect it that I still remember that yesterday was the day we first drove in the bike my pretty babygirl, it's almost 2 months and in those days 58 days that we've met there was never a dull moment being with you. At first I really didn't expect you would suddenly ride in the back of my bike, It was really unexpected how you suddenly showed up in my life, where I didn't really know at first how I would feel about you, but what I felt when we both went for a ride suddenly It felt comfortable. The kind of comfort that I was looking for, something that I was praying for all my life, It was really the best thing that happened to my life. Day by day I kept on falling for you, I was really not the kind of someone who would suddenly share how I feel but, I just knew that if this is not it then who is? so I knew there was a risk when I confessed my feelings for you, but I guess I just like taking risks, my pretty baby 😉.`;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg,#fff0f6,#ffeef8)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '24px'
    }}>
      <div style={{
        maxWidth: 900,
        width: '100%',
        borderRadius: 20,
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        background: 'white',
        padding: 28,
        position: 'relative'
      }}>
        <h2 style={{color: '#c026d3', margin: 0, fontSize: 20}}>{header}</h2>
        <div style={{marginTop: 16, whiteSpace: 'pre-line', color: '#4a044e', lineHeight: 1.6}}>{message}</div>
        <div style={{marginTop: 20, textAlign: 'right', color: '#c026d3', fontWeight: '600'}}>— Josh</div>
        <button
          onClick={() => window.print()}
          style={{
            position: 'absolute',
            right: 20,
            top: 20,
            background: '#ec4899',
            color: 'white',
            border: 'none',
            padding: '8px 12px',
            borderRadius: 8,
            cursor: 'pointer'
          }}
        >
          Print / Save
        </button>
      </div>
    </div>
  );
}
