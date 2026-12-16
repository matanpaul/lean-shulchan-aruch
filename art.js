const glyphs = {
 shofar:'M4 4q2 4 0 9c9 9 15 3 16-4l2-2c-2 15-14 20-20 6l2-9Z',
 vessels:'M5 4h14q0 11-7 11T5 4ZM12 15v6m-5 0h10M5 7h14',
 gallery:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 arrow:'M3 12h17m-7-7 7 7-7 7',
 play:'M10 4h4M10 4v6L4 19q-1 2 2 2h12q3 0 2-2l-6-9V4M8 14h8',
 book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
 github:'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.435.372.81 1.102.81 2.222 0 1.606-.015 2.896-.015 3.29 0 .32.21.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12Z',
 code:'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
 search:'M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
 check:'M4 12l5 5 11-11', open:'M9 4H4v16h16v-5M13 3h8v8M21 3L10 14',
 courts:'M14 8V3H3v18h11v-5m0-8h7v8h-7M7 8h3M7 12h3M7 16h3',
 lights:'M12 4v16M7 7v3q0 4 5 4t5-4V7M3 8v3q0 6 9 6t9-6V8M8 21h8',
 sukkah:'M4 20V7h16v13H4m-2-13h20M5 4l4 3m1-3 4 3m1-3 4 3M9 20v-8h6v8',
 needle:'M3 21L16 4c4-5 9 0 4 4L3 21ZM16 8l2-2M7 6C-3 4 4 16 16 7',
 omer:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',
 key:'M11 12a5.5 5.5 0 1 1 2-2l9 9-3 3-2-2 1-1-2-2-1 1-4-4zM7 7h.1',
 mixture:'M3 10h18q-1 10-9 10T3 10ZM8 6l2-3m4 3 2-3M9 21h6',
 ratio:'M4 6h16M12 3v17m-5 1h10M5 6l-4 9q4 4 8 0L5 6m14 0-4 9q4 4 8 0l-4-9M1 15h8m6 0h8',
 matzah:'M3 3h18v18H3zM7 7h.1M12 7h.1M17 7h.1M7 12h.1M12 12h.1M17 12h.1M7 17h.1M12 17h.1M17 17h.1',
 minyan:'M16 21v-2a6 6 0 0 0-12 0v2M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 4q6 4 0 7M18 14q4 1 4 7',
 reset:'M3 4v6h6M3 10a9 9 0 1 1 1 7', info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 7.5v.3',
 globe:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3q-8 9 0 18 8-9 0-18',
 list:'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11'
}
function icon(name,size=20){
 if(name==='github')return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${glyphs.github}"/></svg>`
 return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true"><path d="${glyphs[name]}"/></svg>`
}
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const group=(x,y,s,body)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`
