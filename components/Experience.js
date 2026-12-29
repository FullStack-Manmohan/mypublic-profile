import ResumeDownloadButton from "./ResumeDownloadButton";
import ResumeExperienceList from "./ResumeExperienceList";

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="section-shell">
        <div className="flex flex-col gap-5 border-b border-[var(--border-hairline)] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="section-heading">Career Progression</h2>
            <p className="section-lead">
              Progressive technical and people leadership across federal research, HIPAA public-health platforms, distributed consumer scale, and full-stack product delivery.
            </p>
          </div>
          <ResumeDownloadButton />
        </div>

        {/* Un-nested editorial timeline directly on page canvas */}
        <div className="mt-2">
          <ResumeExperienceList />
        </div>
      </div>
    </section>
  );
}
