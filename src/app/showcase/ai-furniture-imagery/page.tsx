import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Divider from "@/components/Divider";
import Footer from "@/components/Footer";
import PillButton from "@/components/PillButton";
import RotatingTextBadge from "@/components/RotatingTextBadge";
import SectionEyebrow from "@/components/SectionEyebrow";
import { contact } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

// Unlisted pitch page: shared by direct link only, so it stays out of search
// results and is deliberately absent from the nav and the sitemap.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "AI Furniture Imagery",
    description:
      "A concept portfolio from EWO Solutions: photo-real room scenes generated with AI from a single studio shot of each furniture piece.",
    path: "/showcase/ai-furniture-imagery",
  }),
  robots: { index: false, follow: false },
};

const img = (name: string) => `/images/showcase/furniture/${name}.jpg`;

type Scene = {
  src: string;
  alt: string;
  label: string;
  title: string;
  spec: { term: string; detail: string }[];
};

type Study = {
  num: string;
  name: string;
  body: string;
  studio: { src: string; alt: string; caption: string };
  scenes: Scene[];
};

const studies: Study[] = [
  {
    num: "01",
    name: "Curved bouclé sofa",
    body: "The same reference shot, briefed into two very different homes. Nothing about the sofa was changed between them, only the description of the room.",
    studio: {
      src: img("sofa-studio"),
      alt: "Studio shot of a curved three-seater sofa in ivory bouclé on a low oak plinth, against a plain grey backdrop.",
      caption: "Ivory bouclé three-seater on an oak plinth, plain grey backdrop.",
    },
    scenes: [
      {
        src: img("sofa-coastal"),
        alt: "The same sofa in a coastal home at golden hour, on a jute rug beside a travertine coffee table with an open book.",
        label: "Output: scene A",
        title: "Coastal home, golden hour",
        spec: [
          { term: "Setting", detail: "Living room with tall windows looking onto the sea" },
          { term: "Light", detail: "Low, warm evening sun" },
          { term: "Styling", detail: "Travertine table, jute rug, branches in a ceramic vase" },
        ],
      },
      {
        src: img("sofa-townhouse"),
        alt: "The same sofa in a panelled townhouse sitting room with a sash window, herringbone floor and a pale stone fireplace, in soft daylight.",
        label: "Output: scene B",
        title: "Heritage townhouse, overcast morning",
        spec: [
          { term: "Setting", detail: "Panelled sitting room, sash window, stone fireplace" },
          { term: "Light", detail: "Soft, cool daylight" },
          { term: "Styling", detail: "Abstract canvas, brass floor lamp, wool rug" },
        ],
      },
    ],
  },
  {
    num: "02",
    name: "Walnut dining table",
    body: "A table is rarely bought on its own. The scene puts chairs, a laid setting and a view around it, which a packshot cannot show.",
    studio: {
      src: img("table-studio"),
      alt: "Studio shot of a long walnut dining table with a softly rounded top on two fluted pedestal legs, against a plain grey backdrop.",
      caption: "Solid walnut top on two fluted pedestal legs.",
    },
    scenes: [
      {
        src: img("table-farmhouse"),
        alt: "The same walnut table, simply laid, in a plastered farmhouse dining room with linen chairs and steel-framed doors opening onto vineyards and mountains.",
        label: "Output: scene",
        title: "Winelands farmhouse, late afternoon",
        spec: [
          { term: "Setting", detail: "Plastered dining room opening onto vineyards" },
          { term: "Light", detail: "Late sun through steel-framed doors" },
          { term: "Styling", detail: "Linen chairs, stoneware, olive branches" },
        ],
      },
    ],
  },
  {
    num: "03",
    name: "Leather armchair",
    body: "An evening scene like this would normally mean a location and a long lighting set-up. Here it was a change to the brief.",
    studio: {
      src: img("chair-studio"),
      alt: "Studio shot of an armchair in cognac leather with channel stitching on a slim blackened-steel frame, against a plain grey backdrop.",
      caption: "Cognac leather with channel stitching on a blackened-steel frame.",
    },
    scenes: [
      {
        src: img("chair-study"),
        alt: "The same leather armchair in a home library at dusk, beside a brass reading lamp and a small side table with an open book and a cup, on a patterned rug.",
        label: "Output: scene",
        title: "Home library, evening",
        spec: [
          { term: "Setting", detail: "Library corner with dark shelving, at dusk" },
          { term: "Light", detail: "A single brass reading lamp" },
          { term: "Styling", detail: "Patterned rug, side table, open book" },
        ],
      },
    ],
  },
];

const steps = [
  {
    name: "Reference",
    desc: "One clean studio shot per piece, or the packshots you already have. Dimensions and material swatches help us keep scale and colour honest.",
  },
  {
    name: "Scene brief",
    desc: "Together we define the rooms for each collection: architecture, light, styling and mood, so the images look like your brand and not a stock interior.",
  },
  {
    name: "Generate and check",
    desc: "We produce the scenes, then compare each one against the reference for proportion, upholstery, grain, stitching and colour, and correct or redo anything that has drifted.",
  },
  {
    name: "Review and deliver",
    desc: "You review, we revise, and the final images are delivered sized for your website, catalogue and social channels.",
  },
];

const helps = [
  {
    name: "Room scenes without set builds",
    desc: "The lifestyle images that take the longest to stage are the ones produced from the brief.",
  },
  {
    name: "Several settings for one piece",
    desc: "Show the same sofa in a coastal home and a city townhouse without moving it.",
  },
  {
    name: "Seasonal and campaign refreshes",
    desc: "New imagery for existing pieces without bringing them back into the studio.",
  },
  {
    name: "Rooms you could not practically shoot in",
    desc: "Architecture and views chosen for the collection, not for what is available on the day.",
  },
];

const cameraWins = [
  {
    name: "The reference shot itself",
    desc: "Each piece still needs one clean, well-lit photograph to work from.",
  },
  {
    name: "Close-ups of material",
    desc: "Where the exact grain, weave or stitching is the selling point, photograph it.",
  },
  {
    name: "Exact colour matching",
    desc: "Fabric and timber tones are checked against swatches and may need correcting by hand.",
  },
];

const tagBase =
  "absolute left-4 top-4 rounded-full px-4 py-1.5 text-[12px] font-bold uppercase tracking-[.1em] text-ink md:left-6 md:top-6";

const waHref = `https://wa.me/${contact.phones[0].replace(/\D/g, "")}?text=${encodeURIComponent(
  "Hi! I saw your AI furniture imagery portfolio and I'd like to talk about a pilot.",
)}`;

export default function AiFurnitureImageryPage() {
  return (
    <main>
      {/* HERO */}
      <header className="mx-auto max-w-[1426px] px-9 pt-[90px] pb-[60px]">
        <p className="mb-[22px] text-[15px] font-bold uppercase tracking-[.1em] text-lilac">
          Concept portfolio <span className="text-lime">→︎</span> AI product imagery
        </p>
        <div className="flex flex-wrap items-end justify-between gap-10">
          <h1 className="max-w-[980px] text-balance text-[clamp(52px,7.5vw,120px)] font-light leading-[1.02] tracking-[-2px]">
            One studio shot,
            <br />
            <span className="font-bold">
              any room<span className="text-lime">.</span>
            </span>
          </h1>
          <div className="max-w-[400px] pb-3 text-right">
            <p className="text-[clamp(19px,1.7vw,26px)] font-bold leading-[1.3] text-lilac">
              Photo-real room scenes from a single product photo
            </p>
            <p className="mt-4 text-sm font-semibold text-lilac">
              <span className="mr-3 inline-block h-px w-[120px] bg-lilac align-middle" />
              For a luxury furniture range
            </p>
          </div>
        </div>
      </header>
      <Divider className="mx-auto max-w-[1426px] px-9" />

      {/* HERO IMAGE */}
      <section className="mx-auto max-w-[1848px] px-9 pt-[70px]">
        <figure className="m-0">
          <div className="relative aspect-[3/2] overflow-hidden rounded-panel lg:aspect-[2/1]">
            <Image
              src={img("sofa-coastal")}
              alt="A curved ivory bouclé sofa on an oak plinth in a living room with tall windows looking onto the sea, lit by low evening sun."
              fill
              priority
              quality={90}
              sizes="(max-width: 1848px) 100vw, 1776px"
              className="object-cover object-[50%_58%]"
            />
          </div>
          <figcaption className="mx-auto mt-4 max-w-[1354px] text-[14.5px] text-ink/60">
            Study 01. A curved bouclé sofa placed in a coastal home at golden hour,
            generated from the studio shot shown below.
          </figcaption>
        </figure>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-[1426px] px-9 py-[90px]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,480px),1fr))] items-start gap-16">
          <div>
            <h2 className="mb-9 text-[clamp(32px,3.4vw,52px)] font-normal leading-[1.12] tracking-[.05em]">
              Photograph each piece once. Brief the rooms instead of building them.
            </h2>
            <PillButton href="/contact" rest="dark" hover="lime">
              Start a pilot
            </PillButton>
          </div>
          <div className="text-[16.5px] leading-[1.75] text-ink/80">
            <p className="mb-5">
              Lifestyle photography is where a furniture shoot spends its time: sets are
              built, pieces are moved, light is chased. Our approach keeps the part a
              camera does best, a clean studio shot of each piece, and uses AI to
              produce the room scenes around it.
            </p>
            <p>
              The room, the light and the styling are set by a written brief, so a new
              setting for a piece is a change of words and not a new set. The three
              studies below show the idea on a sofa, a dining table and an armchair.
            </p>
          </div>
        </div>
      </section>

      {/* DISCLOSURE PANEL */}
      <section className="mx-auto max-w-[1848px] px-9">
        <div className="relative grid grid-cols-[repeat(auto-fit,minmax(min(100%,480px),1fr))] items-center gap-10 overflow-hidden rounded-panel bg-lilac px-[8%] py-14 md:gap-16 md:py-[110px]">
          <RotatingTextBadge
            text="AI GENERATED · AI GENERATED · AI GENERATED ·"
            className="absolute left-[6%] top-1/2 -mt-[210px] size-[420px] opacity-[.22]"
          />
          <div className="relative">
            <p className="mb-[18px] text-base font-bold uppercase tracking-[.1em] text-white">
              What you are looking at
            </p>
            <h2 className="text-[clamp(36px,4vw,62px)] font-normal leading-[1.04] tracking-[.05em] text-ink">
              Every image here is AI-generated
            </h2>
          </div>
          <div className="relative text-[17px] leading-[1.65] text-ink/85">
            <p className="mb-5">
              That includes the studio shots as well as the rooms. The three pieces were
              invented for this demonstration and are not the products of any client.
            </p>
            <p>
              On a real project the starting point is your own photography of your own
              furniture. What this page shows is the step after that: taking one plain
              product shot and producing room scenes from it.
            </p>
          </div>
        </div>
      </section>

      {/* STUDIES */}
      <section className="mx-auto max-w-[1426px] px-9 pt-[120px] pb-5">
        <SectionEyebrow>Three studies</SectionEyebrow>
        <h2 className="max-w-[900px] text-balance text-[clamp(38px,4.5vw,68px)] font-normal leading-[1.08] tracking-[.05em]">
          From packshot to placed
        </h2>
      </section>

      {studies.map((study) => (
        <section key={study.num} className="mx-auto max-w-[1426px] px-9 pt-[60px] pb-[40px]">
          <Divider className="mb-[60px]" />
          <div className="grid items-start gap-12 lg:grid-cols-[5fr_9fr] lg:gap-[72px]">
            <div>
              <span className="text-[clamp(56px,6vw,92px)] font-bold leading-none text-lilac">
                {study.num}
              </span>
              <h3 className="mt-4 mb-[18px] text-[clamp(30px,3vw,46px)] font-normal leading-[1.15]">
                {study.name}
              </h3>
              <p className="mb-9 max-w-[440px] text-[16.5px] leading-[1.75] text-ink/80">
                {study.body}
              </p>
              <figure className="m-0 max-w-[480px]">
                <div className="relative overflow-hidden rounded-card">
                  <Image
                    src={study.studio.src}
                    alt={study.studio.alt}
                    width={1500}
                    height={1130}
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="w-full"
                  />
                  <span className={`${tagBase} bg-white`}>Input: studio shot</span>
                </div>
                <figcaption className="mt-3.5 text-[14.5px] text-ink/60">
                  {study.studio.caption}
                </figcaption>
              </figure>
            </div>
            <div className="flex flex-col gap-14">
              {study.scenes.map((scene) => (
                <div key={scene.src}>
                  <div className="relative overflow-hidden rounded-card">
                    <Image
                      src={scene.src}
                      alt={scene.alt}
                      width={1600}
                      height={1066}
                      quality={90}
                      sizes="(max-width: 1024px) 100vw, 880px"
                      className="w-full"
                    />
                    <span className={`${tagBase} bg-lime`}>{scene.label}</span>
                  </div>
                  <h4 className="mt-6 mb-4 text-[clamp(21px,1.9vw,26px)] font-medium tracking-[-.3px]">
                    {scene.title}
                  </h4>
                  <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-x-8 gap-y-4">
                    {scene.spec.map(({ term, detail }) => (
                      <div key={term} className="border-t border-lilac pt-3">
                        <dt className="text-[13px] font-bold uppercase tracking-[.1em] text-lilac">
                          {term}
                        </dt>
                        <dd className="mt-1 text-[15.5px] leading-[1.55] text-ink/80">{detail}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* PROCESS PANEL */}
      <section className="mx-auto max-w-[1848px] px-9 pt-[70px]">
        <div className="rounded-panel bg-ink px-[6%] py-14 text-white md:py-[90px]">
          <p className="mb-4 text-[15px] font-bold uppercase tracking-[.1em] text-lime">
            How it would work
          </p>
          <h2 className="mb-14 text-[clamp(32px,3.6vw,54px)] font-normal leading-[1.1]">
            On your range, in four steps<span className="text-lime">.</span>
          </h2>
          <div
            className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,270px),1fr))] gap-5"
            data-stagger
          >
            {steps.map(({ name, desc }, i) => (
              <div
                key={name}
                className="rounded-frame bg-white px-[30px] py-8 text-ink transition-transform duration-250 hover:-translate-y-1"
              >
                <span className="text-base font-semibold text-lilac">
                  {String(i + 1).padStart(2, "0")}.
                </span>
                <h3 className="mt-3.5 mb-2.5 text-[21px] font-semibold tracking-[-.3px]">
                  {name}
                </h3>
                <p className="text-[15px] leading-[1.6] text-ink/70">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HONEST FIT */}
      <section className="mx-auto max-w-[1426px] px-9 pt-[120px] pb-[100px]">
        <SectionEyebrow>An honest fit</SectionEyebrow>
        <h2 className="mb-14 max-w-[900px] text-balance text-[clamp(38px,4.5vw,68px)] font-normal leading-[1.08] tracking-[.05em]">
          Where this saves studio time, and where it doesn&rsquo;t
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-x-[72px] gap-y-14">
          {[
            { heading: "Where it helps", items: helps },
            { heading: "Where a camera still wins", items: cameraWins },
          ].map(({ heading, items }) => (
            <div key={heading}>
              <h3 className="mb-5 flex items-center gap-3 text-[clamp(22px,2vw,28px)] font-medium tracking-[-.3px]">
                <span className="inline-block size-3 rounded-full bg-lime" />
                {heading}
              </h3>
              <ul>
                {items.map(({ name, desc }) => (
                  <li key={name} className="border-t border-lilac/60 py-5">
                    <strong className="block text-[17.5px] font-semibold">{name}</strong>
                    <span className="mt-1 block text-[15.5px] leading-[1.6] text-ink/70">
                      {desc}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-12 max-w-[760px] text-[16.5px] leading-[1.75] text-ink/80">
          The scenes above come straight from the generator, with only overall
          sharpening and grain applied and no retouching of the furniture itself.
          Compare each studio shot with its scene and you will find small differences
          in detail. On client work, step three exists to catch exactly that before
          anything reaches you.
        </p>
      </section>

      {/* CTA PANEL */}
      <section className="mx-auto max-w-[1848px] px-9">
        <div className="rounded-panel bg-ink px-[8%] py-14 text-white md:py-[100px]">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,480px),1fr))] items-end gap-10 md:gap-16">
            <div>
              <SectionEyebrow color="lime">Next step</SectionEyebrow>
              <h2 className="text-[clamp(40px,4.5vw,70px)] font-normal leading-none tracking-[.05em]">
                The fairest test is your own furniture
                <span className="text-lime">.</span>
              </h2>
            </div>
            <div>
              <p className="mb-[30px] text-[clamp(18px,1.6vw,24px)] leading-[1.5] tracking-[.05em]">
                A small pilot on a handful of your pieces, set beside the images from
                your last shoot, will tell you more than this page can.
              </p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
                <PillButton href="/contact" rest="lime" hover="dark">
                  Start a pilot
                </PillButton>
                <Link
                  href={waHref}
                  className="inline-flex items-center gap-2.5 border-b-[1.5px] border-lime pb-0.5 text-base font-medium text-lime transition-colors hover:border-white hover:text-white"
                >
                  WhatsApp us ↗︎
                </Link>
              </div>
              <p className="mt-9 text-[15.5px] leading-8 text-white/70">
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-lime">
                  {contact.email}
                </a>
                <br />
                {contact.phones[0]}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
