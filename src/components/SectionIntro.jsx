/**
 * Cabeçalho de secção — kicker, título e texto opcional.
 */
export default function SectionIntro({
  kicker,
  title,
  titleAccent,
  description,
  align = "left",
  className = "",
}) {
  return (
    <header className={`section-intro section-intro--${align} ${className}`.trim()}>
      {kicker ? <p className="section-intro__kicker">{kicker}</p> : null}
      <h2 className="section-intro__title">
        {title}
        {titleAccent ? <span className="section-intro__accent">{titleAccent}</span> : null}
      </h2>
      {description ? <p className="section-intro__desc">{description}</p> : null}
    </header>
  );
}
