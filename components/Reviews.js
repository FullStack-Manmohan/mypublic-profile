const curatedEndorsements = [
  {
    text: "Right from the start, Manmohan showcased an impressive mastery of both front-end and back-end technologies, seamlessly integrating all components to create a cohesive and robust application — from intuitive user interfaces to complex server-side logic.",
    client: "Full-Stack Platform Lead",
    context: "Hawaii Enterprise Collaboration",
  },
  {
    text: "Manmohan is worth every cent. His work ethic, communication, and engineering skills are excellent. I would recommend him to any business that wants the best outcome for their product.",
    client: "Startup Founder",
    context: "Custom SaaS Product Delivery",
  },
  {
    text: "I would recommend Mohan for any project. His personal ownership and determination to lead his team to meet client goals stood out throughout delivery.",
    client: "Product Owner",
    context: "Consumer Sports Platform",
  },
  {
    text: "Excellent talent — I am happy with the entire product development and delivery. I highly recommend Manmohan for any Node and React platform work.",
    client: "Engineering Stakeholder",
    context: "Automotive Finance Platform",
  },
  {
    text: "Manmohan was attentive throughout and handled complex mathematical and architectural revisions consistently until delivery was rock solid.",
    client: "Real Estate Tech Client",
    context: "Financial Calculation Engine",
  },
  {
    text: "Manmohan has excellent knowledge as a full-stack architect and delivered cleanly on our SaaS technical consultation and implementation.",
    client: "SaaS Product Team",
    context: "Architecture & Full-Stack Consulting",
  },
];

export default function Reviews() {
  return (
    <section id="endorsements" className="bg-[var(--bg-surface)] py-20">
      <div className="section-shell">
        <div className="max-w-3xl">
          <h2 className="section-heading">Stakeholder Endorsements</h2>
          <p className="section-lead">
            Selected feedback from 65 commercial engagements — Top Rated Plus, 100% Job Success, and a 5.0 rating across 61 verified reviews on Upwork.
          </p>
        </div>

        {/* Clean editorial pull-quote layout (zero repetitive star-card chrome) */}
        <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {curatedEndorsements.map((item) => (
            <figure
              key={item.context}
              className="flex flex-col justify-between border-t border-[var(--border-hairline)] pt-5"
            >
              <blockquote className="text-sm leading-relaxed text-[var(--fg-secondary)]">
                &ldquo;{item.text}&rdquo;
              </blockquote>
              <figcaption className="mt-4">
                <p className="text-sm font-semibold text-[var(--fg-primary)]">
                  {item.client}
                </p>
                <p className="text-xs text-[var(--fg-muted)]">{item.context}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
