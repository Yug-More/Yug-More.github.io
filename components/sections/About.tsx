import { Section } from "@/components/layout/Section";

const interests = [
  "Software engineering",
  "Artificial intelligence and machine learning",
  "Full-stack product development",
  "Technical teaching and mentorship",
  "Software reliability and evaluation",
];

export function About() {
  return (
    <Section
      id="about-detail"
      eyebrow="About"
      title="About"
      intro="My work asks how software can retrieve, retain and act on information reliably."
    >
      <div className="about-grid">
        <div className="prose">
          <p>Building Parallel, a collaborative workspace for teams, made persistent context a practical engineering problem: useful information lives across conversations, documents and code. That work led me to ask what happens when an agent retains information after its source is wrong or removed. MemoryFence studies that question through controlled experiments on provenance and deletion.</p>
          <p>My other work includes empirical evaluation of financial forecasting models and SafetyLens, a team-built workplace safety prototype. At San José State University, I teach programming and machine learning and mentor tutors. Industry internships in manufacturing IT and data analytics have grounded my work in operational systems and real constraints.</p>
        </div>
        <aside className="interest-panel" aria-label="Interests">
          <h3>Interests</h3>
          <ul>
            {interests.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}
