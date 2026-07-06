import SectionIntro from "./SectionIntro";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Partner, Northwind Capital",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop",
    quote:
      "“Acquired is my flight routine. The level of detail changes how I evaluate every investment.”",
  },
  {
    name: "Marcus Webb",
    role: "CEO, Lattice Labs",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=96&h=96&fit=crop",
    quote:
      "“It’s rare to find storytelling this rigorous. We play episodes for our entire leadership team.”",
  },
  {
    name: "Elena Rossi",
    role: "Product lead, Meridian",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&h=96&fit=crop",
    quote:
      "“Every episode feels like a masterclass in strategy, culture, and execution.”",
  },
];

export default function Listeners() {
  return (
    <section className="listeners section-block" id="ouvintes">
      <div className="section-container listeners-inner">
        <div className="listeners-intro">
          <SectionIntro
            kicker="04 · Comunidade"
            title="From our "
            titleAccent="listeners"
            description="Thousands of founders, investors, and operators tune in every week."
          />
        </div>
        <ul className="testimonial-list">
          {testimonials.map((t) => (
            <li key={t.name} className="testimonial">
              <img className="testimonial-avatar" src={t.avatar} alt="" loading="lazy" />
              <div>
                <strong>{t.name}</strong>
                <div className="role">{t.role}</div>
                <blockquote>{t.quote}</blockquote>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
