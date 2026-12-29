import type { Metadata } from "next";
import Footer from "@/components/Footer";
import {
  BreadcrumbSchema,
  WebApplicationSchema,
} from "@/components/StructuredData";
import { RingScreens } from "@/components/home/Days";
import { Arrow, Check } from "@/components/home/icons";
import PathClose from "@/components/paths/PathClose";
import PathFaq from "@/components/paths/PathFaq";
import PathHero from "@/components/paths/PathHero";
import "@/components/home/home.css";
import "@/components/paths/paths.css";

/*
 * /apple-watch — the watch way in (two-paths positioning, 26/11/2026; doc
 * "Merios — double positionnement (montre / sang)"). Destination of the watch
 * ads and of the home's "I have an Apple Watch" door, and the answer to
 * Livity's /watch. Every claim is what the 2.3 does (its free plan: the daily
 * scores, not the detail behind them): "explained", never a training
 * instruction; Garmin, Oura and Whoop are competitors, never sources, until
 * the app session has measured what they write to Apple Health.
 */

const PAGE_URL = "https://merios.life/apple-watch";
const TITLE = "Merios for Apple Watch: Recovery, Sleep & Stress, Free";
const DESCRIPTION =
  "Your Apple Watch knows more than it tells you. Merios explains your recovery, sleep and stress every morning. No extra device needed. Daily scores are free.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Merios",
    type: "website",
    locale: "en_US",
  },
};

const MORNING: [string, string, string][] = [
  [
    "Today",
    "How am I doing?",
    "Your night, your recovery, your stress and your activity on one screen, and what deserves your attention today.",
  ],
  [
    "Morning check-in",
    "Before your numbers, how do you feel?",
    "Three questions after you wake up: how rested you feel, your energy, your mood. Your answers sit next to your night and your day. They never change your numbers.",
  ],
  [
    "Weekly challenge",
    "A goal set from your own days.",
    "Pick a goal for the week, set from your own usual days. A day without data is never counted as missed.",
  ],
];

const FREE = [
  "Your last 365 days imported from Apple Health, read only",
  "Your Sleep, Activity and Zen scores, every day",
  "The morning check-in and the weekly challenge",
  "Breathe: four guided rhythms, from 1 to 10 minutes",
];
const PLUS = [
  "Your Readiness every morning, and the detail behind every score",
  "Your lab reports scanned from a photo or a PDF, each next to the ones before",
  "Biological age, recomputed with every new report",
  "Your 7-day score and how it is computed",
  "A full year of every daily line, and a monthly report",
];

const FAQ = [
  {
    q: "Do I need an extra device?",
    a: "No. Merios reads what your Apple Watch and your iPhone already record in Apple Health: sleep, heart rate, heart rate variability, activity and workouts. No band to rent, no ring to buy.",
  },
  {
    q: "Are the daily scores really free?",
    a: "Yes. The Apple Health import, your Sleep, Activity and Zen scores, the morning check-in, the weekly challenge and Breathe are free for good, with no trial clock. Merios Plus is for going further: your Readiness each morning, the detail behind every score, lab report scans, biological age, your 7-day score, a full year of every daily line and a monthly report.",
  },
  {
    q: "Does Merios work with Garmin, Oura or Whoop?",
    a: "Merios reads Apple Health only. If your Garmin, Oura or Whoop app writes sleep, heart rate or workouts to Apple Health, Merios sees only what it writes there, and we have not yet measured what each one shares. Merios is built and tested with the Apple Watch.",
  },
  {
    q: "Does Merios tell me when to train or rest?",
    a: "It gives you a reading, not a training plan. With Merios Plus, your Readiness comes with one of four words each morning: Push, Train, Go easy or Rest. It is a wellness guide built from your own nights and your training load, and what you do with it is your call.",
  },
  {
    q: "Does Merios work without an Apple Watch?",
    a: "Yes, with what your iPhone records on its own, such as steps and walking, and with your lab reports. Sleep stages, heart rate variability and the tension minutes of Zen need a watch.",
  },
  {
    q: "What does Merios do with my Apple Health data?",
    a: "It reads it, read only, to draw your days. Your health data is encrypted in transit and at rest, hosted in Ireland, never sold and never used for advertising. You can export or delete everything from inside the app.",
  },
];

export default function AppleWatchPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://merios.life" },
          { name: "Apple Watch", url: PAGE_URL },
        ]}
      />
      <WebApplicationSchema />

      <main className="hv2">
        <PathHero
          pill="For your Apple Watch"
          title={
            <>
              Your Apple Watch knows more <em>than it tells you.</em>
            </>
          }
          sub="Recovery, sleep and stress, explained every morning, from the data your watch already records. No extra device needed."
          cta="Get your free daily scores"
          from="apple-watch"
          assure={
            <>
              Works with the Apple Watch you already wear.
              <br />
              iPhone, iOS 15.1 or later.
            </>
          }
          facts={["No extra device needed", "Free, every day", "Apple Health, read only"]}
          screen={{
            src: "/images/v2/screens/today.jpg",
            alt: "The Merios Today screen with Merios Plus, example data: 7h24 of sleep, a Readiness of 70 marked Train, and a recovery score of 75.",
            caption: "Today with Merios Plus · Example data",
          }}
        />

        {/* 01 · Every morning */}
        <section className="hv2-sec" aria-labelledby="aw-morning-title">
          <div className="hv2-wrap">
            <p className="hv2-eyebrow">01 · Every morning</p>
            <div className="hv2-headrow">
              <h2 className="hv2-h2" id="aw-morning-title">
                One look in the morning, <em>and you know.</em>
              </h2>
              <p className="hv2-lead">
                Your watch counts all night and all day. Merios turns it into
                a few plain sentences, read against your own usual days, not
                an average of other people.
              </p>
            </div>
            <ul className="pth-cards" data-rv="">
              {MORNING.map(([k, h, p]) => (
                <li key={k} className="pth-card">
                  <p className="pth-card__k">{k}</p>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 02 · The three rings */}
        <section className="hv2-sec hv2-days" aria-labelledby="aw-rings-title">
          <div className="hv2-wrap">
            <p className="hv2-eyebrow">02 · Three rings</p>
            <div className="hv2-headrow">
              <h2 className="hv2-h2" id="aw-rings-title">
                Each ring opens <em>a full screen.</em>
              </h2>
              <p className="hv2-lead">
                Sleep, Activity and Zen each answer one question, every day,
                from what your iPhone and Apple Watch already record.
              </p>
            </div>
            <RingScreens />
          </div>
        </section>

        {/* 03 · Free, every day */}
        <section className="hv2-sec" aria-labelledby="aw-free-title">
          <div className="hv2-wrap">
            <p className="hv2-eyebrow">03 · Free, every day</p>
            <div className="hv2-headrow">
              <h2 className="hv2-h2" id="aw-free-title">
                Your daily scores stay <em>free.</em>
              </h2>
              <p className="hv2-lead">
                No trial clock on your daily scores. Plus is there for the detail
                behind them, your blood tests and the long view, if you want them.
              </p>
            </div>
            <div className="hv2-plans__grid" data-rv="">
              <article className="hv2-plan hv2-plan--free">
                <h3 className="hv2-plan__name">Free, every day</h3>
                <p className="hv2-plan__price">
                  <b>$0</b>
                  <span>for good</span>
                </p>
                <ul>
                  {FREE.map((f) => (
                    <li key={f}>
                      <Check />
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
              <article className="hv2-plan hv2-plan--free">
                <h3 className="hv2-plan__name">Merios Plus, if you want more</h3>
                <p className="hv2-plan__note">
                  $79 a year, with a 3-day free trial on the annual plan.
                </p>
                <ul>
                  {PLUS.map((f) => (
                    <li key={f}>
                      <Check />
                      {f}
                    </li>
                  ))}
                </ul>
                <a className="hv2-textlink" href="/pricing">
                  See pricing <Arrow width={16} />
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* 04 · Nothing to buy */}
        <section className="hv2-sec" aria-labelledby="aw-buy-title">
          <div className="hv2-wrap">
            <p className="hv2-eyebrow">04 · Nothing to buy</p>
            <h2 className="hv2-h2" id="aw-buy-title">
              Thinking about a Whoop or a ring? <em>Your watch already measures what they sell.</em>
            </h2>
            <ul className="pth-need" data-rv="">
              <li>
                <h3>A strap</h3>
                <p>A band to wear day and night, with a membership to use it.</p>
              </li>
              <li>
                <h3>A smart ring</h3>
                <p>A ring to buy and size, then a membership for most of its insights.</p>
              </li>
              <li className="is-merios">
                <h3>Merios</h3>
                <p>The Apple Watch you already wear, and your iPhone. Free, every day.</p>
              </li>
            </ul>
            <p className="pth-fine">
              Merios reads Apple Health. It does not connect to the Whoop or
              Oura apps: from them, it sees only what they write to Apple
              Health. Whoop and Oura are trademarks of their owners.
            </p>
          </div>
        </section>

        {/* 05 · The bridge to the blood way in */}
        <section className="hv2-sec pth-bridge" aria-labelledby="aw-bridge-title">
          <div className="hv2-wrap">
            <div className="pth-bridge__card" data-rv="">
              <div>
                <p className="hv2-eyebrow">05 · When your blood test lands</p>
                <h2 className="pth-bridge__title" id="aw-bridge-title">
                  Merios reads it <em>next to your nights.</em>
                </h2>
                <p className="pth-bridge__body">
                  Your blood test sees one day. Your watch saw the other 364.
                  Scan the report you already have and every marker sits in
                  your lab&rsquo;s range, next to your sleep, activity and
                  stress. Scanning is part of Merios Plus, typing values in is
                  free, and there is no new blood draw.
                </p>
              </div>
              <a className="hv2-textlink" href="/bloodwork">
                Read your blood test with Merios <Arrow width={16} />
              </a>
            </div>
          </div>
        </section>

        {/* 06 · Privacy */}
        <section className="hv2-sec" aria-labelledby="aw-private-title">
          <div className="hv2-wrap">
            <p className="hv2-eyebrow">06 · Privacy</p>
            <h2 className="hv2-h2" id="aw-private-title">
              Your data stays <em>yours.</em>
            </h2>
            <ul className="pth-privacy" data-rv="">
              <li>
                <b>Read only</b>
                Merios reads Apple Health. It writes nothing back.
              </li>
              <li>
                <b>Never sold</b>
                Your health data is never sold and never used for advertising.
              </li>
              <li>
                <b>Hosted in Ireland</b>
                Encrypted in transit and at rest.
              </li>
              <li>
                <b>Yours to delete</b>
                Export or delete everything, at any time, from the app.
              </li>
            </ul>
            <p className="pth-links">
              <a className="hv2-textlink" href="/privacy">
                Read the privacy policy <Arrow width={16} />
              </a>
              <a className="hv2-textlink" href="/security">
                See where your data goes <Arrow width={16} />
              </a>
            </p>
          </div>
        </section>

        <PathFaq eyebrow="07 · Questions" questions={FAQ} />

        <PathClose
          title={
            <>
              Your mornings, <em>explained.</em>
            </>
          }
          sub="Merios, the preventive health platform for your iPhone. No extra device needed. Free, every day."
          cta="Get your free daily scores"
          from="apple-watch"
        />
      </main>
      <Footer />
    </>
  );
}
