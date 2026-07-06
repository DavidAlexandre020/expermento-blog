export default function PageHero({ kicker, title, lead }) {
  return (
    <header className="page-header page-reveal">
      <div className="page-inner">
        {kicker ? <p className="page-kicker">{kicker}</p> : null}
        <h1 className="page-title">{title}</h1>
        {lead ? <p className="page-lead">{lead}</p> : null}
      </div>
    </header>
  );
}
