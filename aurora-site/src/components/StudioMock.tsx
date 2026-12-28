const LINES: [boolean, string, string?][] = [
  [true, 'Like “New mugs are here” by @cafe.luna'],
  [true, 'Comment on “Which color?” by @studio.norte', 'The green one looks great!'],
  [false, 'Like “Sunday market” by @barrio.prints'],
];

/** An illustrated, pure-CSS picture of the studio after a preview: the list you approve before anything is sent. */
export function StudioMock() {
  return (
    <div className="art" role="img" aria-label="Illustration: after a preview, Aurora lists what it would do. You untick lines and approve the rest.">
      <div className="orb one" /><div className="orb two" />
      <div className="bcard" aria-hidden="true">
        <div className="chrome-bar"><i /><i /><i /><span>Aurora Studio</span></div>
        <div className="body">
          <div className="mbar"><span>👁 <b>PREVIEW DONE</b> — nothing was sent</span></div>
          <p className="mh">Do these for real?</p>
          <p className="sub">Untick what you do not want.</p>
          <div className="mt">{LINES.map(([on, text, comment]) => (
            <div key={text} className={on ? 'on' : 'off'}><i>{on ? '✓' : ''}</i><span>{text}{comment ? <em className="mc">{comment}</em> : null}</span></div>))}
          </div>
          <div className="mgo">Do these 2 for real</div>
          <div className="msub">Live actions today: 4 of 10 · slow start, week 1</div>
        </div>
      </div>
      <div className="note-float" aria-hidden="true"><span className="s">✦</span><div><b>You decide</b>Preview · Approve · Pause · Stop</div></div>
    </div>
  );
}
