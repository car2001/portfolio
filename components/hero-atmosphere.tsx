const stars = [[56,112],[164,68],[228,197],[329,112],[487,174],[554,63],[666,121],[726,245],[458,315],[190,327],[69,265],[574,357]];

export function HeroAtmosphere() {
  return <div className="hero-atmosphere" aria-hidden="true">
    <div className="ambient-glow"/><div className="ambient-spotlight"/>
    <svg className="ambient-network" viewBox="0 0 780 420" preserveAspectRatio="xMidYMid slice" focusable="false">
      <path d="M56 112 164 68 228 197 329 112 487 174 554 63 666 121 726 245 574 357 458 315 487 174M69 265 190 327 228 197M458 315 574 357" fill="none"/>
      {stars.map(([x,y],i)=><circle key={x} cx={x} cy={y} r={i%3===0?2.6:1.6} style={{animationDelay:i*.68+'s'}}/>)}
    </svg>
  </div>;
}