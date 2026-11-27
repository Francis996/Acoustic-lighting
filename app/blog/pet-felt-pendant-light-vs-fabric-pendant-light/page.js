import content from "../../../content/siteContent.json";
import { ArticleBrandCard } from "../../../components/ArticleBrandCard";
import { RelatedArticles } from "../../../components/RelatedArticles";
import { SiteFooter } from "../../../components/SiteFooter";
import { SiteHeader } from "../../../components/SiteHeader";
import { absoluteUrl, createPageMetadata } from "../../../lib/metadata";
import styles from "./page.module.css";

const pathname = "/blog/pet-felt-pendant-light-vs-fabric-pendant-light";
const title = "PET Felt vs Fabric Pendant Lights";
const seoTitle = "PET Felt vs Fabric Pendant Lights: Buyer’s Guide";
const description =
  "Compare PET felt and fabric pendant lights for sound absorption, light quality, fire documents, cleaning and installed cost. Know what to ask before ordering.";
const datePublished = "2026-11-26";
const heroImage = "/assets/img/blog/pet-felt-vs-fabric-pendant-lights-hero.webp";
const heroAlt = "Two unlit pendant shades over a table: dark cut PET felt ribs on the left and a woven fabric drum on the right";
const fabricChart = "/assets/img/blog/type-f-velvet-fabric-color-chart.webp";
const author = {
  "@type": "Organization",
  name: "FLOSEEK Acoustic Lighting",
  url: absoluteUrl("/about")
};

const comparisonRows = [
  ["Build", "Nonwoven sheet, often cut or folded into shape.", "Cloth over a frame, sometimes with a lining or backing."],
  ["Sound", "Exposed felt can absorb sound; results depend on the fixture.", "Some fabrics let sound reach an absorber behind them."],
  ["Light", "Opaque ribs can hide the source or cut off light at some angles.", "A translucent shade can glow. An opaque lining changes that."],
  ["Fire evidence", "Match the felt grade, thickness and finish to the report.", "Check whether the report covers the textile, coating and backing."],
  ["Care", "Look for dust traps at cut edges and between ribs.", "Check the care instructions and whether the shade comes off."]
];

const faqs = [
  {
    question: "Is PET felt a type of fabric?",
    answer: "Yes. PET felt is usually a nonwoven polyester textile: the fibers are matted together rather than woven into a cloth. In lighting catalogs, “fabric shade” usually means a cloth covering or a shade stretched over a frame."
  },
  {
    question: "Can one pendant use both PET felt and fabric?",
    answer: "Yes. A shaped felt body can have a decorative fabric face. Check how that extra layer affects light, cleaning and acoustic performance, and confirm that the reports cover the combined construction."
  },
  {
    question: "Can a fabric pendant be acoustic without a felt backing?",
    answer: "Yes. Some fabrics can absorb sound in a suitable construction, such as a textile with an air space behind it. Ask for data on the finished fixture; an air space alone does not prove useful absorption."
  },
  {
    question: "Will an acoustic pendant stop sound from reaching the next room?",
    answer: "No. Sound absorption reduces reflections in the room where the pendant hangs. Keeping sound from passing through a wall, door or ceiling is a separate sound isolation problem.",
    link: ["/blog/acoustic-lighting-vs-soundproofing", "See how absorption differs from soundproofing."]
  }
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: title,
  description,
  image: [absoluteUrl(heroImage)],
  datePublished,
  author,
  publisher: {
    "@type": "Organization",
    name: author.name,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/assets/img/brand/floseek-logo-header.png")
    }
  },
  mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(pathname) },
  inLanguage: "en",
  articleSection: "Lighting Materials"
};

export function generateMetadata() {
  const metadata = createPageMetadata({
    pathname,
    title: seoTitle,
    description,
    images: [{ url: heroImage, width: 1600, height: 900, alt: heroAlt }]
  });

  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: datePublished,
      authors: [author.url],
      section: "Lighting Materials"
    }
  };
}

function ComparisonTable() {
  return (
    <div className={styles.comparison}>
      <table className={styles.table}>
        <caption>What typically differs between the two shades</caption>
        <thead>
          <tr>
            <th scope="col">Check</th>
            <th scope="col">PET felt</th>
            <th scope="col">Fabric</th>
          </tr>
        </thead>
        <tbody>
          {comparisonRows.map(([factor, felt, fabric]) => (
            <tr key={factor}>
              <th scope="row">{factor}</th>
              <td>{felt}</td>
              <td>{fabric}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <SiteHeader content={content} />
      <main id="top" className="blog-article-page">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }}
        />

        <section className={`article-hero section-dark ${styles.hero}`}>
          <div className="wrap article-hero-grid">
            <div className="article-hero-copy reveal">
              <p className="eyebrow">Pendant shade comparison</p>
              <h1 id="article-title">{title}</h1>
              <p>
                Two shades can look equally soft in a rendering. In the room, they may
                send light in different directions, need different care and help
                with echo to different degrees. Here’s what to check before choosing.
              </p>
              <div className="hero-actions">
                <a className="btn primary" href="#compare">Compare the shades</a>
                <a className="btn glass" href="/contact" data-contact-popup>Request material samples</a>
              </div>
            </div>
            <figure className="article-hero-media reveal">
              <img
                className={styles.heroImage}
                src={heroImage}
                alt={heroAlt}
                width={1600}
                height={900}
                loading="eager"
                fetchPriority="high"
              />
              <figcaption>
                Illustration: cut PET felt ribs (left) and a fabric drum shade (right).
                The construction is visible; acoustic performance has to be measured.
              </figcaption>
            </figure>
          </div>
        </section>

        <div className="article-content-layout wrap">
          <article className="article-body" aria-labelledby="article-title">
            <div className="article-meta">
              <span>By {author.name}</span>
              <span><time dateTime={datePublished}>November 26, 2026</time></span>
              <span>8 min read</span>
            </div>

            <section className="article-section" id="compare">
              <h2>Which pendant should you choose?</h2>
              <p>
                <strong>Start with PET felt if you want a shaped shade that could also help reduce echo.</strong>{" "}
                If you want a pleated, woven or softly glowing finish, start with fabric.
                Either can work in an acoustic scheme. If the pendant needs to meet part of
                the room’s acoustic target, count only the absorption supported by evidence
                for the finished fixture, whatever it’s made of.
              </p>
              <ComparisonTable />
            </section>

            <section className="article-section" id="construction">
              <h2>Look behind the shade material</h2>
              <p>
                PET felt is a mat of polyester fibers. In a pendant, it’s often stiff
                enough to cut into ribs or fold into a shade. “Fabric” usually means a
                cloth such as a weave, knit or velvet. It might stretch over a frame,
                stick to a liner or cover a sound-absorbing core.
              </p>
              <p>
                Think of a felt coaster and an upholstered chair. The coaster holds
                its shape; the cloth on the chair is just the layer you touch. A fabric
                pendant can be built the same way. Ask what’s behind the cloth before
                assuming it behaves like a bare swatch.
              </p>
              <p>
                On the drawing, ask the supplier to identify the face, lining or core
                and how they’re attached. Note the material code, felt thickness and
                density or fabric weight, plus any coating or adhesive. Our{" "}
                <a href="/blog/pet-felt-acoustic-material-lighting-guide">PET felt material guide</a>{" "}
                explains what the felt specification can tell you.
              </p>
            </section>

            <section className="article-section" id="sound">
              <h2>Which pendant absorbs more sound?</h2>
              <p>
                <strong>The shade name can’t tell you.</strong> A pleated curtain hanging
                away from glass and the same cloth pulled tight over a board won’t behave
                the same way. In a pendant, the exposed faces, folds, gaps and backing
                also matter. An open weave may let sound reach an absorbing layer; a
                coating or dense backing can change what reaches it.{" "}
                <a href="https://journals.sagepub.com/doi/10.1177/0040517511429604">
                  Measurements on woven fabrics with an air gap
                </a>{" "}
                show why the setup matters.
              </p>
              <p>
                A flat sheet’s noise reduction coefficient (NRC) isn’t a per-pendant
                rating. For a suspended fixture, ask for <strong>equivalent sound
                absorption area per fixture, by frequency band</strong>, where
                available. Think of it as the area of a perfectly absorbing surface
                that would take out as much sound at that frequency, not the actual
                size of the shade.{" "}
                <a href="https://www.iso.org/standard/34545.html">ISO 354</a>{" "}
                covers the room test;{" "}
                <a href="https://www.iso.org/standard/67230.html">ISO 20189</a>{" "}
                explains how single interior objects can be assessed.
              </p>
              <p>
                If the lab hung six pendants, check whether the table reports the
                whole group or one fixture. Send your acoustician the report, tested
                model and size, mounting and spacing. If all you have is a material
                rating, don’t use it as the fixture’s contribution to the room.{" "}
                <a href="/blog/nrc-alpha-w-sabins-acoustic-lighting">NRC, αw and sabins explained</a>{" "}
                shows how to read those numbers.
              </p>
            </section>

            <section className="article-section" id="lighting">
              <h2>Compare the light at the table, not just the wattage</h2>
              <p>
                The same LED can give two different results. A deep felt rib may
                keep the source out of your eyes but leave the far end of the table
                dim. A thin fabric face may glow across the whole shade. Add a dark
                liner and much of the light may go through the opening instead.
              </p>
              <p>
                Compare <strong>delivered lumens</strong> (light leaving the finished
                fixture) and <strong>lux</strong> (light arriving at the desk or table).
                An <a href="https://ies.org/education/learn-about-ies-files/">IES photometric file</a>{" "}
                or LDT file for the exact shade and diffuser shows where the light
                goes. Use it at the planned hanging height. Then sit where a guest
                or colleague would sit and check whether the bright source is visible.
                See the{" "}
                <a href="/blog/led-acoustic-pendant-light-specification-guide">LED pendant specification guide</a>{" "}
                for the other lighting checks.
              </p>
            </section>

            <section className="article-section" id="fire-documents">
              <h2>What do the fire and safety documents cover?</h2>
              <p>
                A report on an unlined cloth isn’t automatically evidence for the same
                cloth glued to a backing. The same goes for a flat felt sheet versus
                a shade made with that sheet, adhesive and hardware. Ask what was
                tested and whether the quoted thickness, facing, treatment and mounting
                fall within the report’s scope.
              </p>
              <p>
                Check <strong>material fire evidence</strong> and{" "}
                <strong>finished-luminaire safety evidence</strong> separately.{" "}
                <a href="https://webstore.iec.ch/en/publication/66620">IEC 60598-1</a>{" "}
                is an example of a general luminaire safety standard, not an approval
                for every destination or installation. Have the project reviewer
                confirm what’s needed before ordering. The{" "}
                <a href="/blog/fire-rated-pet-felt-acoustic-lighting-documents">fire-document checklist</a>{" "}
                explains how to match the reports to the actual order.
              </p>
            </section>

            <section className="article-section" id="care">
              <h2>Who’s going to clean the shade, and how?</h2>
              <p>
                Dust on top of a meeting-room pendant and grease near a restaurant
                kitchen are different problems. Fine dust can hide between felt
                ribs; a cloth seam or lining may show a spot after cleaning.
                And a pendant that’s easy to clean at bench height can be hard to
                reach once it’s hung.
              </p>
              <p>
                Get written care instructions for the exact finish and try the
                approved method on a sample. Ask whether a damaged shade can be
                replaced on its own, whether spares are available and how the
                installer would reach the driver. Don’t assume fabric is washable
                or that instructions for bare felt apply to a coated shade.
              </p>
            </section>

            <section className="article-section" id="color">
              <h2>Approve color with the light off and on</h2>
              <p>
                A swatch settles the color reference. A finished sample shows the
                things a swatch can’t: a felt cut edge, a visible seam or light coming
                through the fabric. Check the shade in daylight, then switch it on
                at the project’s specified color temperature (warm or cool white).
              </p>
              <p>
                FLOSEEK’s{" "}
                <a href="/products/acoustic-pendant-lights">acoustic pendant range</a>{" "}
                shows felt palettes and the Type F velvet fabric chart below. Confirm
                whether the finish is available on the model you’re considering, and
                whether the fabric is a facing or a separate shade.
              </p>
              <figure className="article-image">
                <img
                  src={fabricChart}
                  alt="FLOSEEK Type F velvet fabric swatches with color codes BMA-01 to BMA-35"
                  width={1292}
                  height={724}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  Type F velvet fabric color chart. Use the code to request a physical
                  swatch before approving a finish.
                </figcaption>
              </figure>
              <p className={styles.afterImage}>
                Small differences that pass unnoticed on one sample can stand out
                across a ceiling of matching pendants. Record the approved material
                and sample IDs, agree how much variation is acceptable and ask how
                replacements will be matched. Our{" "}
                <a href="/blog/custom-pet-felt-pendant-lights-guide">custom pendant guide</a>{" "}
                covers sample approval and repeat orders.
              </p>
            </section>

            <section className="article-section" id="cost">
              <h2>Which option costs less once the room is finished?</h2>
              <p>
                Neither is always cheaper. Compare complete fixtures that deliver
                the light and controls the room needs. Include the fixing, wiring,
                delivery, cleaning access and the price of a spare shade. Then add
                any acoustic treatment each option still needs.
              </p>
              <p>
                Take a glass-walled meeting room with a reverberation target
                (how quickly sound should die away). If tested felt pendants meet
                part of the target, quote the remaining wall or ceiling treatment
                with them. If a decorative fabric pendant has no applicable
                acoustic data, quote enough separate treatment to meet the whole
                target. If treatment already in place meets the room’s target,
                there may be no reason to pay for additional absorption in the light. Use the{" "}
                <a href="/blog/is-acoustic-lighting-worth-the-cost">installed cost comparison</a>{" "}
                to price both rooms on the same basis.
              </p>
            </section>

            <section className="article-section" id="quote-checklist">
              <h2>Five things to ask for in both quotes</h2>
              <p>
                Give both suppliers the same brief: room use and ceiling plan,
                hanging height, lighting and acoustic targets, finish and quantity,
                delivery date and destination market.
              </p>
              <ol className="article-numbered-list">
                <li><strong>Model drawing:</strong> dimensions, weight, suspension and the exact shade layers.</li>
                <li><strong>Samples:</strong> a coded swatch and a finished shade in the quoted construction.</li>
                <li><strong>Performance evidence:</strong> matching photometric data and an object-level acoustic report if you’re relying on absorption.</li>
                <li><strong>Project documents:</strong> applicable material fire evidence, luminaire safety documents and installation instructions.</li>
                <li><strong>Price and care:</strong> stated inclusions and exclusions, replacement parts, and care instructions for the finish.</li>
              </ol>
              <p>
                If the two quotes call something “equivalent,” ask which drawing,
                sample or test supports it. The{" "}
                <a href="/blog/commercial-acoustic-lighting-specification">commercial lighting specification guide</a>{" "}
                shows how to record those requirements before approval.
              </p>
            </section>

            <section className="article-section article-faq" aria-labelledby="faq-title">
              <h2 id="faq-title">Frequently asked questions</h2>
              {faqs.map(({ question, answer, link }) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}{link ? <> <a href={link[0]}>{link[1]}</a></> : null}</p>
                </details>
              ))}
            </section>

            <section className="article-section" id="request-samples">
              <h2>Compare two finishes for your room</h2>
              <div className="article-inline-cta">
                <div>
                  <span>FLOSEEK material samples</span>
                  <h3>See the shades before you specify them.</h3>
                  <p>
                    Send your room plan, shortlist, quantity and finish preferences.
                    We’ll confirm which finishes are available for those models,
                    what can be sampled and which documents cover the quoted fixtures.
                  </p>
                </div>
                <a className="btn primary" href="/contact" data-contact-popup>Request samples</a>
              </div>
            </section>

            <RelatedArticles currentPath={pathname} />
          </article>
          <ArticleBrandCard />
        </div>
      </main>
      <SiteFooter content={content} />
    </>
  );
}
