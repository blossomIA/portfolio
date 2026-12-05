import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import "@/styles/resume.css";

export const metadata: Metadata = pageMeta({ title: "Résumé", description: "A continuous thread: product design roles at Seashell Labs, Megadel Africa and Abstract9 Designs, and where it started at GoMyCode.", path: "/resume" });

/**
 * The download points at Google Drive when NEXT_PUBLIC_RESUME_DRIVE_ID is set
 * (the file ID between /d/ and /view of a link shared "Anyone with the link ·
 * Viewer"); otherwise at public/resume.pdf, which ships with the site.
 */
const FILE_ID = process.env.NEXT_PUBLIC_RESUME_DRIVE_ID?.trim();
const DOWNLOAD = FILE_ID
  ? `https://drive.google.com/uc?export=download&id=${FILE_ID}`
  : "/resume.pdf";

type Role = {
  year: string;
  type: string;
  role: string;
  org: string;
  href?: string;
  body: string;
};

const ROLES: Role[] = [
  {
    year: "2025",
    type: "Full-time · Remote",
    role: "Product Designer",
    org: "Seashell Labs",
    body: "Led a company-wide design system serving three product squads: component contracts, token architecture and documentation that became the single source of truth for design and engineering. I also take designs out of Figma and into working React and Next.js components with Claude Code, Cursor and MCP.",
  },
  {
    year: "2024",
    type: "Full-time",
    role: "Product Designer",
    org: "Megadel Africa (Meerge)",
    body: "Redesigned supplier discovery and onboarding for a pan-African B2B platform serving restaurants. Designed and tested restaurant management tools with PMs and engineers, and set up the design-system guidelines behind them.",
  },
  {
    year: "2023",
    type: "Full-time",
    role: "Product Designer",
    org: "Abstract9 Designs",
    body: "Ran end-to-end design for client products: research, wireframes, prototypes and iteration in Figma and Sketch, with style guides and specifications that kept brand and UI consistent through handoff.",
  },
  {
    year: "2023",
    type: "Training",
    role: "Product Design",
    org: "GoMyCode",
    href: "https://gomycode.com",
    body: "Completed intensive product design training with a focus on UX fundamentals, design thinking, and Figma. Graduated with a capstone that secured a first professional contract within two months.",
  },
];

/** Download the résumé as a PDF, or as Word for anyone who needs to edit or upload it. */
function Cta() {
  return (
    <div className="rs-actions">
      <a className="btn btn-solid" href={DOWNLOAD} download="Amarachi-Blossom-Resume.pdf">
        Download PDF
      </a>
      <a className="btn btn-line" href="/resume.docx" download="Amarachi-Blossom-Resume.docx">
        Word (.docx)
      </a>
    </div>
  );
}

export default function ResumePage() {
  return (
    <div className="rs">
      <header className="wrap rs-head">
        <span className="tag lab">Résumé · Experience</span>
        <h1 className="d rs-title">A continuous thread.</h1>
        <p className="rs-lede">
          From learning the fundamentals to leading a company-wide design system, each role built on the last.
        </p>
        <Cta />
      </header>

      <section className="wrap" aria-label="Experience">
        <ol className="rs-list">
          {ROLES.map((r) => (
            <li key={r.year + r.org} className="rs-item">
              <div className="rs-when">
                <span className="rs-year">{r.year}</span>
                <span className="rs-type">{r.type}</span>
              </div>
              <div className="rs-what">
                <h2 className="rs-role">
                  {r.role}
                  <span className="rs-dot" aria-hidden>
                    ·
                  </span>
                  {r.href ? (
                    <a className="rs-org" href={r.href} target="_blank" rel="noreferrer">
                      {r.org}
                    </a>
                  ) : (
                    <span className="rs-org">{r.org}</span>
                  )}
                </h2>
                <p>{r.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap">
        <div className="rs-end">
          <div>
            <h2 className="d">Want the full picture?</h2>
            <p>Tools, skills, education and contact details, all on one page.</p>
          </div>
          <Cta />
        </div>
      </section>
    </div>
  );
}
