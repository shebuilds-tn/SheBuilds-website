import "./JoinUsContent.css";
import JoinPuzzle from "./JoinPuzzle.jsx";
import ChapterPass from "./ChapterPass.jsx";

// The four Join us actions, shown as interlocking puzzle pieces (the first two are the top row).
// Wording, links and colours are unchanged from the earlier cards. `external` marks the links
// that used to open in a new tab; JoinPuzzle doesn't support that yet, so it isn't passed on.
const actions = [
  {
    id: "speak", color: "var(--color-forest)", tag: "Speaker", question: "Want to share knowledge?", cta: "Speak", external: true,
    href: "https://docs.google.com/forms/d/e/1FAIpQLScMcvEDfeZCSzKJTxmcTrmfma8S3_ZTlU4xbeuak4CzfG0VTA/viewform"
  },
  {
    id: "volunteer", color: "var(--color-burnt-orange)", tag: "Volunteer", question: "Want to contribute?", cta: "Volunteer", external: true,
    href: "https://docs.google.com/forms/d/e/1FAIpQLScwtk79fVA7s6C8VhjCCFW9fLHFd_e6gSbZO84cqu_mLry9Mg/viewform"
  },
  {
    id: "sponsor", color: "var(--color-brown)", tag: "Sponsor", question: "Want to help us grow?", cta: "Sponsor", external: true,
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=connect@shebuildschennai.in&su=Sponsorship%20Inquiry%20-%20SheBuilds&body=Hello%20SheBuilds%20Team,%0A%0AI%20am%20interested%20in%20exploring%20a%20sponsorship%20or%20partnership%20opportunity%20with%20SheBuilds.%0A%0APlease%20share%20more%20details%20about%20the%20available%20options.%0A%0ABest%20regards,%0A"
  },
  {
    id: "chapter", color: "var(--color-sky)", tag: "Chapter Builder", question: "Want to build?", cta: "Create a chapter", external: true,
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=team@shebuildschennai.in&su=Start%20a%20SheBuilds%20Chapter&body=Hello%20SheBuilds%20Team,%0A%0AI%20would%20love%20to%20start%20a%20SheBuilds%20chapter%20in%20%5Byour%20city/college%5D.%0A%0ALet%20me%20know%20how%20to%20get%20started!%0A%0ABest%20regards,%0A"
  },
];

const cards = actions.map(({ id, tag, question, cta, href, color, external }) => ({
  id, tag, question, cta, href, color, external,
}));

export default function JoinUsContent() {
  return (
    <section className="about__intro join-us__section" aria-labelledby="join-us-heading">
      <h2 id="join-us-heading" className="about__heading">
        Join Us
      </h2>

      {/* Puzzle on the left, interactive Chapter Pass builder on the right on desktop */}
      <div className="join-us__layout">
        <div className="join-us__puzzle">
          <JoinPuzzle cards={cards} />
        </div>

        <div className="join-us__pass" data-reveal>
          <ChapterPass />
        </div>
      </div>
    </section>
  );
}
