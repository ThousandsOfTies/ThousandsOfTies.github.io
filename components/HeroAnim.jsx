/* global React */
const { useEffect, useState, useRef } = React;

// === Animated hero glyph: a "knot" of ties weaving together ===
function KnotMark({ size = 120, stroke = "var(--green)", accent = "var(--terra)" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <filter id="knot-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="0.4" />
        </filter>
      </defs>
      {/* Three interlocking arcs = "thousands of ties" */}
      <g filter="url(#knot-soft)" strokeWidth="3" strokeLinecap="round" fill="none">
        <circle cx="44" cy="50" r="22" stroke={stroke} />
        <circle cx="76" cy="50" r="22" stroke={stroke} />
        <circle cx="60" cy="76" r="22" stroke={accent} />
      </g>
      {/* Tiny tie-dot in center */}
      <circle cx="60" cy="60" r="2.5" fill={stroke} />
    </svg>
  );
}

// The little workbench draws on the goldfish game, MyFriend and VibeRemote.
function Workbench() {
  const ink = "#203e39", jade = "#347362", mint = "#9cd4b4", coral = "#ed754a", sun = "#f7bd4c", paper = "#fffcf1";
  return (
    <svg className="bench" viewBox="0 0 620 460" role="img" aria-label="金魚が泳ぐノートパソコンと、ペンギンロボット、小さなリモコンが並ぶ作業机"
      stroke={ink} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <defs>
        <pattern id="bench-grid" width="22" height="22" patternUnits="userSpaceOnUse">
          <path d="M22 0H0V22" stroke="#59967f" strokeWidth="1.1" opacity=".29"/>
        </pattern>
      </defs>
      <path fill="#e1edda" stroke="none" d="M73 323C-7 247 36 121 146 96S342 0 477 69C604 133 599 321 505 365S167 410 73 323Z"/>
      <path d="M30 86H583V365H30Z" fill="url(#bench-grid)" stroke="none"/>
      <ellipse cx="316" cy="363" rx="286" ry="39" fill="#e8debf" stroke="none"/>
      <path d="M19 358H601M48 373H99M482 383H571M122 399H165"/>
      <g transform="translate(84 113) skewX(-6)">
        <rect x="7" y="4" width="326" height="211" rx="15" fill={ink}/>
        <rect width="326" height="211" rx="15" fill={paper}/>
        <rect x="13" y="14" width="300" height="180" rx="6" fill="#19453e"/>
        <path d="M14 42H310"/>
        {[coral,sun,mint].map((color,i)=><circle key={color} cx={30+i*15} cy="28" r="4" fill={color} stroke="none"/>)}
        <g stroke={mint} strokeWidth="5">
          <path d="M32 65H70M32 143H85M32 160H62M76 160H100M32 177H46"/>
          <path d="M46 82H102M77 65H95M46 116H75" stroke={sun}/>
          <path d="M46 99H64M76 99H92M60 177H81" stroke="#fa976a"/>
        </g>
        <rect x="123" y="55" width="175" height="124" rx="9" fill="#b3e1d9"/>
        <path d="M126 80Q163 69 200 80T296 79M259 162q-2-14 11-25M270 163q1-12 13-17" stroke="#559f91" strokeWidth="3"/>
        <g className="fish">
          <path d="M187 112Q169 89 150 99Q167 115 150 140Q173 140 190 124" fill={coral}/>
          <path d="M201 98Q197 79 216 83L230 98M205 134Q204 151 225 145L233 133" fill={sun}/>
          <path d="M181 117C189 88 249 81 257 115C251 147 195 147 181 117Z" fill={paper}/>
          <path d="M190 117C193 102 210 95 223 97Q212 117 225 136Q197 135 190 117M230 96Q248 99 252 113Q236 113 230 96" stroke="none" fill={coral}/>
          <circle cx="238" cy="115" r="4.5" fill={ink} stroke="none"/>
          <path d="M210 116q-7 0-13 10q13 1 17-4" fill={sun} strokeWidth="2.5"/>
        </g>
        <g stroke="#fff" strokeWidth="2.8"><circle cx="267" cy="102" r="4"/><circle cx="278" cy="87" r="6"/></g>
      </g>
      <path d="M63 324H394L453 346H115Z" fill="#bed6c4"/>
      <path d="M63 324L115 346H453L451 351Q449 357 438 357H116L65 335Z" fill={jade}/>
      <path d="M132 331H319M178 338H251" strokeWidth="4"/>
      <g transform="rotate(-6 464 230)">
        <path d="M466 152V117"/><circle cx="466" cy="109" r="10" fill={coral}/>
        <path d="M393 253Q373 268 354 307Q350 318 365 313Q391 307 409 283M533 247Q575 232 578 207Q577 192 565 200L523 225" fill={jade}/>
        <path d="M427 309V345M490 309V345" strokeWidth="15"/>
        <path d="M417 336Q385 337 385 354H446V340Z M481 340V354H542Q540 336 507 336Z" fill={sun}/>
        <rect x="390" y="142" width="149" height="187" rx="63" fill={jade}/>
        <rect x="406" y="162" width="116" height="146" rx="49" fill={paper}/>
        <rect x="403" y="177" width="121" height="57" rx="26" fill={ink}/>
        <g stroke={mint} strokeWidth="8"><path d="M435 209q7-17 15 0M477 209q8-17 16 0"/></g>
        <path d="M448 234Q464 211 481 234L465 245Z" fill={sun}/>
        <rect x="439" y="262" width="51" height="29" rx="7" fill={mint}/>
        <circle cx="453" cy="276" r="4" fill={coral} strokeWidth="2"/><path d="M466 275h12M466 281h12" strokeWidth="2"/>
        <circle cx="390" cy="258" r="9" fill={sun}/><circle cx="538" cy="244" r="9" fill={sun}/>
      </g>
      <g className="ai-note">
        <path d="M299 32H383Q399 32 399 48V78Q399 94 383 94H366L376 115L341 94H299Q283 94 283 78V48Q283 32 299 32Z" fill={paper}/>
        <text x="304" y="74" fontSize="31" fontWeight="700" className="mono" fill={ink} stroke="none">AI</text>
        <path d="M368 46Q369 62 384 62Q369 63 368 79Q366 63 352 62Q367 61 368 46Z" fill={sun} strokeWidth="2.5"/>
      </g>
      <path d="M73 197C9 208 7 318 61 318M74 318C152 308 130 370 200 373C259 376 240 424 304 422Q354 421 358 397" stroke={jade} strokeWidth="5"/>
      <g transform="translate(280 369) rotate(-8)">
        <rect x="3" y="5" width="122" height="57" rx="10" fill={ink}/>
        <rect width="122" height="57" rx="10" fill={coral}/>
        <rect x="9" y="8" width="71" height="40" rx="4" fill={ink}/>
        <path d="M20 21l9 7-9 7M38 35h15" stroke={mint}/>
        <circle cx="100" cy="28" r="11" fill={paper}/>
      </g>
      <g transform="translate(43 265)">
        <path d="M6 25H-3C-30 25-27 64 6 61" strokeWidth="11"/>
        <path d="M6 25H-3C-30 25-27 64 6 61" stroke={paper} strokeWidth="5"/>
        <path d="M1 12H82L77 77Q76 93 42 93T6 77Z" fill={sun}/>
        <ellipse cx="42" cy="12" rx="41" ry="11" fill={paper}/>
        <ellipse cx="42" cy="15" rx="32" ry="6" fill="#79422d" strokeWidth="2"/>
        <path d="M29 44L19 53L29 62M53 44L63 53L53 62M46 40L36 66"/>
        <path d="M29 -7C39 -19 17 -21 29 -37M51 -12C61 -24 41 -26 51 -42" stroke="#619782"/>
      </g>
      <path d="M60 110L45 96M81 97L79 77M107 98L115 82M539 139L552 123M551 157L573 152" stroke={coral} strokeWidth="5"/>
      <path d="M490 399h64l17-6-17-6h-64Z" fill={sun} transform="rotate(12 515 398)"/>
    </svg>
  );
}
window.KnotMark = KnotMark;
window.Workbench = Workbench;
