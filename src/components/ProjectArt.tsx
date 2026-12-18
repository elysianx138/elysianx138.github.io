// Original illustrations, not screenshots or measured data.
export function ProjectArt({ dragon = false }: { dragon?: boolean }) {
  if (!dragon) return (
    <svg viewBox="0 0 440 196" aria-hidden="true" className="project-art">
      <defs>
        <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#90baa9"/></pattern>
        <linearGradient id="paper" x2="1" y2="1"><stop stopColor="#e3efe4"/><stop offset="1" stopColor="#a4d8bd"/></linearGradient>
      </defs>
      <rect width="440" height="196" fill="url(#paper)"/>
      <rect width="440" height="196" fill="url(#dots)"/>
      <g transform="translate(64 25) rotate(-5 154 75)">
        <rect x="5" y="7" width="310" height="150" rx="9" fill="#1c4c43" opacity=".25"/>
        <rect width="310" height="150" rx="9" fill="#fbfff8" stroke="#21554b" strokeWidth="1.5"/>
        <path d="M0 24H310M77 24V150" stroke="#c4dacf"/>
        {[13,22,31].map(x=><circle key={x} cx={x} cy="12" r="2.6" fill="#477567"/>)}
        <text x="14" y="55" fontFamily="Georgia,serif" fontWeight="bold" fontSize="25" fill="#153f36">c7s</text>
        {[45,32,38,29].map((w,i)=><rect key={i} x="15" y={70+i*14} width={w} height="4" rx="2" fill={i?'#d4e3da':'#348b71'}/>)}
        {[44,68,92,116].map(y=><path key={y} d={'M94 '+y+'h198'} stroke="#d4e3da" strokeDasharray="3 3"/>)}
        {[18,29,22,38,30,43,56,34,44,68,60,50,70,85,79,95].map((h,i)=><rect key={i} x={96+i*12} y={131-h} width="8" height={h} rx="1" fill="#a1dcc1"/>)}
        <path d="M95 108L125 87 151 96 176 62 201 76 222 57 244 66 284 35" stroke="#175e4e" strokeWidth="3" fill="none"/>
        <circle cx="284" cy="35" r="5" fill="#f27747"/>
      </g>
    </svg>
  )
  return (
    <svg viewBox="0 0 440 196" aria-hidden="true" className="project-art">
      <defs>
        <linearGradient id="dusk" x2="0" y2="1"><stop stopColor="#62539a"/><stop offset=".52" stopColor="#ed959a"/><stop offset=".82" stopColor="#ffd193"/></linearGradient>
        <g id="pine" fill="#24233f"><path d="M-2 0v-12h-13v-5h4v-6h4v-4h-5v-5h5v-7h3v-8h3v-7h3v7h3v8h3v7h5v5H8v4h4v6h4v5H3V0Z"/></g>
      </defs>
      <rect width="440" height="196" fill="url(#dusk)"/>
      <circle cx="281" cy="97" r="43" fill="#ffe6ad"/>
      <g shapeRendering="crispEdges">
        {Array.from({length:36},(_,i)=><rect key={i} x={(i*113)%440} y={(i*i*13)%65} width={i%5?1:2} height="2" fill="#fff8de" opacity=".7"/>)}
        <path fill="#ffb9ae" d="M45 60h36v-5h38v5h30v3H45zM309 79h50v-5h37v5h44v4H309zM165 89h67v-4h31v8h-98z"/>
        <path fill="#ad6989" d="M0 114h66V99h37V82h27v14h20v16h35v14h37v10h69v-13h22v-13h25V98h31V83h21v13h50v100H0Z"/>
        <path fill="#624876" d="M0 93h40v15h43v16h41v14h68v10h92v-9h47v-14h22v-13h40V93h47v103H0Z"/>
        <path fill="#24233f" d="M0 131h61v12h44v10h97v8h29v15h53v-10h55v-20h39v-12h62v62H0Z"/>
        {[[22,140,2],[54,147,1.35],[86,158,.8],[368,158,.85],[396,143,1.6],[430,146,2.2]].map(([x,y,s])=><use key={x} href="#pine" transform={'translate('+x+' '+y+') scale('+s+')'}/>)}
        {['#ec8b75','#93cfc6','#ffc46d','#b2aff5'].map((c,i)=><g key={c} transform={'translate('+(121+i*21)+' '+(i%2?125:122)+')'}>
          <path d="M0 0h12v12H0zM1 12h10v19H7v-7H5v7H1z" fill="#29233e"/>
          <path d="M0 12h12v10H0zM3 3h9v3H3z" fill={c}/>
          <path d="M9 6h3v3H9z" fill="#fff1c5"/>
        </g>)}
      </g>
    </svg>
  )
}
