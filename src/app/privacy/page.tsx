import { Metadata } from 'next';
import Footer from "@/components/Footer";
import LegalPageLayout, { type TocItem } from "@/components/ui/LegalPageLayout";
import legal from "@/components/legal/legalBody.module.css";
import { BreadcrumbSchema } from "@/components/StructuredData";

// Privacy Policy v2.3.0 — written for app 2.3, which asks permission feature by feature.
// The app records its own version (CURRENT_PRIVACY_VERSION in meryos/src/services/consent-service.ts).
// Bump POLICY_VERSION, POLICY_DATE and the history table together.
const POLICY_VERSION = "2.3.0";
const POLICY_DATE = "December 28, 2026";
const POLICY_DATE_ISO = "2026-12-28";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    `Merios Privacy Policy (v${POLICY_VERSION}): what health data we read, why, who processes it, how to export or delete it. Hosted in the EU, never sold; health data never used for ads.`,
  alternates: {
    canonical: "https://merios.life/privacy",
  },
  openGraph: {
    title: "Privacy Policy",
    description:
      `Merios Privacy Policy (v${POLICY_VERSION}). What health data Merios reads, why, who processes it, and how to export or delete it.`,
    url: "https://merios.life/privacy",
    type: "website",
  },
};

const tocItems: TocItem[] = [
  { id: "who-we-are", label: "Who we are" },
  { id: "data-we-collect", label: "Data we collect" },
  { id: "how-we-use-your-data", label: "How we use your data" },
  { id: "ai-processing", label: "AI processing" },
  { id: "apple-health", label: "Apple Health data" },
  { id: "service-providers", label: "Service providers" },
  { id: "storage-and-security", label: "Storage & security" },
  { id: "legal-bases", label: "Legal bases & transfers" },
  { id: "data-retention", label: "Data retention" },
  { id: "your-rights", label: "Your rights" },
  { id: "website", label: "Our website" },
  { id: "childrens-privacy", label: "Children's privacy" },
  { id: "changes-to-this-policy", label: "Changes & version history" },
  { id: "contact-us", label: "Contact us" },
];

const privacyLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Merios Privacy Policy",
  url: "https://merios.life/privacy",
  version: POLICY_VERSION,
  dateModified: POLICY_DATE_ISO,
  publisher: { "@type": "Organization", name: "Merios", url: "https://merios.life" },
};

const H2_STYLE: React.CSSProperties = {
  fontFamily: "var(--font-display)",
  fontSize: "clamp(1.65rem, 1.2rem + 1.3vw, 2.3rem)",
  fontWeight: 600,
  lineHeight: 1.04,
  letterSpacing: "-0.035em",
  color: "var(--color-ink)",
  textWrap: "balance",
};

const H3_STYLE: React.CSSProperties = {
  fontFamily: "var(--font-display)",
  fontSize: "clamp(1.125rem, 1.05rem + 0.3vw, 1.25rem)",
  fontWeight: 700,
  lineHeight: 1.2,
  letterSpacing: "-0.022em",
  color: "var(--color-ink)",
};

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://merios.life" },
          { name: "Privacy", url: "https://merios.life/privacy" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(privacyLd) }}
      />

      <LegalPageLayout
        eyebrow="Privacy"
        title="Privacy Policy"
        subline={`Version ${POLICY_VERSION}`}
        lastUpdated={POLICY_DATE}
        tocItems={tocItems}
      >
        <div className={legal.body}>
          {/* Intro */}
          <section>
            <p>
              This Privacy Policy explains what personal data Merios collects, why, who processes it on our behalf, and how you stay in control of it. It applies to the Merios iPhone app, its Apple Watch app, widgets and Siri shortcuts, and to this website. It is version {POLICY_VERSION}, in effect since {POLICY_DATE}.
            </p>
            <div className={`${legal.card} ${legal.note} mt-6`}>
              <p>
                <strong>Merios is a wellness companion, not a medical device.</strong> It does not provide medical advice and does not diagnose, treat, cure or prevent any disease. Scores and biological age estimates are algorithmic calculations, not clinically validated measurements. Always consult a qualified healthcare professional before making health decisions.
              </p>
            </div>
            <div className={`${legal.card} mt-6`}>
              <p className={legal.cardTitle}>The short version</p>
              <ul className="mt-3 space-y-2 list-disc pl-5">
                <li>We never sell your data and never use your health data for advertising or marketing.</li>
                <li>To measure our ads, Meta learns that the app was installed, that an account was created and that a subscription started. Never any health data (Section 6).</li>
                <li>Your data is hosted in the European Union (Ireland), encrypted in transit and at rest, and only you can access it.</li>
                <li>Apple Health is read only, with your permission, and you can disconnect it at any time.</li>
                <li>The AI features (reading a lab report or body scan, estimating a meal, Ask Merios, writing your reports) are optional and need your consent. Each can be turned off on its own.</li>
                <li>Your meals, water, habits, treatment and Ask Merios conversations are kept on your iPhone only (Section 7).</li>
                <li>You can export or delete everything from inside the app, in a few taps.</li>
              </ul>
            </div>
          </section>

          {/* 1 */}
          <section>
            <h2 id="who-we-are" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>1.</span> Who We Are
            </h2>
            <p className="mt-4">
              Merios is published by <strong>Merios Health LLC</strong>, a limited liability company registered in Wyoming, United States (&ldquo;Merios,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;). Merios Health LLC is the data controller for the personal data described in this policy.
            </p>
            <p className="mt-4">
              Data protection contact: <strong>privacy@merios.life</strong>
            </p>
          </section>

          {/* 2 */}
          <section>
            <h2 id="data-we-collect" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>2.</span> Data We Collect
            </h2>

            <h3 className="mt-8 mb-3" style={H3_STYLE}>Account data</h3>
            <p>
              Your email address (or the address relayed by Sign in with Apple), your name if you provide it, your date of birth and your biological sex. Your date of birth is used to confirm you are 18 or older and, with your sex, to interpret your data against the right reference ranges.
            </p>

            <h3 className="mt-8 mb-3" style={H3_STYLE}>Apple Health data</h3>
            <p>
              If you connect Apple Health, we read the data types you allow, including up to 365 days of history when you first connect: activity (steps, distance, active energy, exercise and stand time, flights climbed), heart (heart rate, resting heart rate, heart rate variability, heart rate recovery), sleep, vitals (respiratory rate, blood oxygen, wrist and basal body temperature, VO2 max), body measurements (weight, height, body fat), mobility, time in daylight, mindful minutes, workouts (with running or cycling power), blood pressure, water, nutrition (energy, protein, carbohydrates, fat, fiber, sugar, sodium, caffeine) and, if you track them in Apple Health, menstrual cycle data and symptoms. See Section 5 for the rules that apply to this data.
            </p>

            <h3 className="mt-8 mb-3" style={H3_STYLE}>Blood test results</h3>
            <p>
              Biomarker values you enter by hand or confirm after scanning a lab report, with their dates and units, and the photos or PDFs you choose to scan (see Section 4: they are processed to read the values and are not kept on Merios&rsquo;s servers). If an app version before 2.3 read your first lab report for free, we also kept a fingerprint of each file read for free for 24 hours, then only the date and number of free reads (Section 9).
            </p>

            <h3 className="mt-8 mb-3" style={H3_STYLE}>Body scan reports</h3>
            <p>
              If you add a DEXA, resting metabolism or lab VO2 max report: the values you review and save, the test date and, if printed, the name of the facility. We do not keep the photo or the file (Section 4).
            </p>

            <h3 className="mt-8 mb-3" style={H3_STYLE}>Meals</h3>
            <p>
              You can log a meal by hand, by scanning a barcode, or with a photo or a few words. The meals you log, with their foods and portions, your calorie target and your weight goal are kept on your iPhone only. The photo of a meal is kept on your iPhone only, outside your iPhone and iCloud backups; it is deleted with the meal, after 90 days at most, when you sign out and when you delete your account. Our server counts your AI meal estimates (time, and whether you have Merios Plus) to apply the daily limit.
            </p>

            <h3 className="mt-8 mb-3" style={H3_STYLE}>A treatment that affects your heart rate</h3>
            <p>
              If you tell Merios that you take a treatment that affects your heart rate, you choose only its kind (for example a beta blocker) and when it started or changed: never its name or dose. This answer is kept on your iPhone only. Merios uses it to restart your heart baselines from that date and, with a beta blocker, to derive your heart rate zones only from what your watch measured. You can change or remove it in You &rsaquo; Treatment.
            </p>

            <h3 className="mt-8 mb-3" style={H3_STYLE}>Journal and cycle</h3>
            <p>
              What you choose to log: how you feel, symptoms, sleep, stress, exercise, nutrition, medications, a free-text daily note and, if you use cycle tracking, your period days and related symptoms.
            </p>

            <h3 className="mt-8 mb-3" style={H3_STYLE}>Data kept on your iPhone</h3>
            <p>
              Some data never reaches Merios&rsquo;s servers: your streak, badges, records, weekly challenges and reminder time, your meals, water, habits and Ask Merios conversations. Section 7 gives the full list.
            </p>
            <h3 className="mt-8 mb-3" style={H3_STYLE}>Data we derive</h3>
            <p>
              Your daily Merios Score and its pillars (Activity, Recovery, Zen), your personal baselines, biomarker trends, biological age estimate, insights and, if you subscribe to Merios Plus, your written reports.
            </p>

            <h3 className="mt-8 mb-3" style={H3_STYLE}>Consent and subscription records</h3>
            <p>
              Which consents you gave or withdrew, when, and under which policy version; your subscription status (never your payment card, which Apple handles); and, if the app showed you the 24-hour offer, its start and end time and whether you took it.
            </p>

            <h3 className="mt-8 mb-3" style={H3_STYLE}>Technical data</h3>
            <p>
              Crash reports and diagnostics (device model, OS and app version, error traces) and product events linked to your account, which tell us whether the app works and what people use: when you open and close the app, which screens, cards and locked features you open, steps such as &ldquo;subscription screen viewed&rdquo; or &ldquo;plan selected&rdquo;, and your answer to &ldquo;How did you hear about Merios?&rdquo; if you give one. These events never contain health values or anything derived from your Apple Health data or your lab results.
            </p>
          </section>

          {/* 3 */}
          <section>
            <h2 id="how-we-use-your-data" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>3.</span> How We Use Your Data
            </h2>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li>Compute your daily score, pillars, baselines and biological age estimate</li>
              <li>Show your trends and your blood results over time, in plain language</li>
              <li>Read the values from a lab report or body scan you add, when you ask for it (Section 4)</li>
              <li>Estimate what a meal contains and answer your questions in Ask Merios, when you ask for it (Section 4)</li>
              <li>Write your monthly report and insights, if you subscribe and consent (Section 4)</li>
              <li>Send the notifications you allow: for example your weekly recap, a report when it is ready, the end of a challenge you chose, optional morning and evening reminders, and the end of a free trial. They never show a health value.</li>
              <li>Manage your account and subscription, and send service emails (sign-in, password reset, account notices)</li>
              <li>Fix crashes, measure whether key screens work, and keep the service secure</li>
              <li>Comply with our legal obligations</li>
            </ul>
            <p className="mt-4">
              <strong>Offers and reminders.</strong>{" "}If you close the Merios Plus screen without subscribing, Merios may show you a discount once, for 24 hours. The 24 hours start when the offer first appears and never restart; we keep its start and end time, and whether you took it, on our server with your account, so it is the same on all your devices. Merios sends no notification about this offer. If you start a free trial, Merios can remind you with a notification on your iPhone the day before it ends. This reminder is scheduled on your iPhone; it does not send your health data anywhere.
            </p>
            <p className="mt-4">
              We <strong>never</strong> sell your data to anyone, and we <strong>never</strong> use your health data or your Apple Health data for advertising, marketing or data mining. We do not share it with data brokers or advertisers, and we do not use it to train AI models.
            </p>
          </section>

          {/* 4 */}
          <section>
            <h2 id="ai-processing" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>4.</span> AI Processing
            </h2>
            <p className="mt-4">
              The AI features below use OpenAI&rsquo;s API, and all of them are optional. Merios asks your permission once before its first AI feature is used, naming OpenAI and what may be sent. After you allow it, Merios does not ask again. Each AI use can be turned off on its own in Settings &rsaquo; Privacy; Merios then asks again before you use that feature.
            </p>

            <h3 className="mt-8 mb-3" style={H3_STYLE}>Reading a lab report</h3>
            <p>
              When you scan a lab report, the photo or PDF is sent over an encrypted connection to OpenAI, which reads the biomarker values. The document is sent as you captured it, including any name or date of birth printed on it. When a reading looks uncertain, a second automated pass re-checks it against the same document and flags anything you should verify. You review the values before they are saved. Merios does not keep the photo or PDF on its servers: only the values you confirm are kept in your account, and, for a file read under the free first report, the fingerprint described in Section 9.
            </p>

            <h3 className="mt-8 mb-3" style={H3_STYLE}>Reading a body scan report</h3>
            <p>
              If you add a DEXA, resting metabolism or lab VO2 max report, the photo or PDF is sent, encrypted, to OpenAI to read its values, with everything printed on it, such as your name and date of birth. You review the values before they are saved. We do not keep the photo or the file.
            </p>

            <h3 className="mt-8 mb-3" style={H3_STYLE}>Estimating a meal</h3>
            <p>
              If you use a photo or a few words, the photo (reduced in size, without its location or other metadata) or the words you typed are sent, encrypted, to our server and then to OpenAI to estimate what the meal contains. Our server keeps neither the photo nor the text. A barcode does not go to OpenAI: it is looked up in Open Food Facts (Section 6).
            </p>

            <h3 className="mt-8 mb-3" style={H3_STYLE}>Ask Merios</h3>
            <p>
              Your question is sent, encrypted, to our server and then to OpenAI to write the answer. With it we send a summary of your numbers: your latest Recovery, Activity and Zen scores and their 7-day averages, your recent sleep, the values of your most recent blood panel with its date, the numbers shown on the screen you asked from (for example the value of a metric today and its 30-day average), and the last few questions and answers of the conversation. We never add your name, your notes or your documents. Our server keeps a count of your questions and a technical log (model, size, processing time, cost); it does not keep the text of your questions or of the answers. Your conversations are kept on your iPhone only, and you can clear them at any time. Ask Merios does not give medical advice, diagnoses or dosing.
            </p>

            <h3 className="mt-8 mb-3" style={H3_STYLE}>Reports and insights</h3>
            <p>
              If you subscribe to Merios Plus and consent to AI insights, your reports are written by an OpenAI model from <strong>aggregated figures</strong> (for example monthly averages, score trends and biomarker changes), never from raw daily Apple Health samples, then checked automatically against our wellness charter so they stay non-medical.
            </p>

            <h3 className="mt-8 mb-3" style={H3_STYLE}>Safeguards</h3>
            <p>
              OpenAI does not use data sent through its API to train its models. It may keep requests in its abuse-monitoring logs for up to 30 days, unless the law requires longer (<a href="https://developers.openai.com/api/docs/guides/your-data" target="_blank" rel="noopener noreferrer" className="underline">OpenAI, &ldquo;Your data&rdquo;</a>). Every AI request is logged by Merios with a request ID, without its content, for audit purposes.
            </p>
          </section>

          {/* 5 */}
          <section>
            <h2 id="apple-health" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>5.</span> Apple Health Data
            </h2>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li>Merios reads Apple Health data only with your permission and never writes to Apple Health.</li>
              <li>It is used only to provide the Merios features described in this policy: scores, baselines, trends, insights and reports.</li>
              <li>It is never used for advertising, marketing or data mining, and never sold or shared with data brokers, advertisers or any third party not needed to run Merios.</li>
              <li>It is never stored in iCloud by Merios. It is synced to your Merios account, encrypted in transit and at rest.</li>
              <li>Only the figures described in Section 4 may be sent to our AI provider, for your reports and your Ask Merios questions; raw samples are never sent to third parties.</li>
              <li>You can stop access at any time in iOS Settings &rsaquo; Health &rsaquo; Data Access &amp; Devices &rsaquo; Merios, and delete the data already synced by deleting your account.</li>
            </ul>
          </section>

          {/* 6 */}
          <section>
            <h2 id="service-providers" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>6.</span> Service Providers
            </h2>
            <p className="mt-4">
              We rely on the following providers (sub-processors). Each receives only what it needs to do its job.
            </p>
            <ul className="mt-4 space-y-3 list-disc pl-5">
              <li>
                <strong>Supabase</strong> (database, authentication, file storage, server functions): hosts all your account and health data, in the European Union (AWS eu-west-1, Ireland).
              </li>
              <li>
                <strong>OpenAI</strong> (United States): reads scanned lab reports and body scans, estimates meals, answers your Ask Merios questions and writes reports and insights, only with your consent (Section 4).
              </li>
              <li>
                <strong>Open Food Facts</strong>{" "}(a public food database): looks up the barcode of a food you scan. Only the barcode number is sent.
              </li>
              <li>
                <strong>Apple</strong>: Sign in with Apple, Apple Health on your device, and in-app purchases. Apple processes your payment; we never see your card.
              </li>
              <li>
                <strong>RevenueCat</strong> (United States): manages subscriptions. Receives an anonymous user ID, your purchase and subscription status and technical device identifiers (identifier for vendors, IP address), never health data. It forwards trial and subscription events to Meta to measure our ads (below).
              </li>
              <li>
                <strong>Meta Platforms</strong>{" "}(United States): measures our ads. Receives the events and identifiers described in &ldquo;Advertising measurement&rdquo; below, never health data.
              </li>
              <li>
                <strong>Sentry</strong>: crash and error monitoring. Receives error reports and a few app events, linked to your account identifier, to find and fix problems; health data is scrubbed from reports before they are sent.
              </li>
              <li>
                <strong>Resend</strong> and <strong>Substack</strong>: send the Baseline newsletter and its welcome email. They receive your email address, never app or health data.
              </li>
              <li>
                <strong>Vercel</strong> and <strong>Google Analytics</strong>: host this website and measure its audience (Section 11). They receive no app or health data.
              </li>
            </ul>
            <p id="advertising-measurement" className="mt-6">
              <strong>Advertising measurement (Meta).</strong>{" "}Merios uses the Meta SDK to learn which of our ads bring people to the app. Meta receives that the app was installed and opened, how long it stays open, and that an account was created. RevenueCat also tells Meta when a trial or a subscription starts, converts or renews, and its price. With these events, Meta receives technical identifiers: an anonymous identifier created by the app, your device&rsquo;s identifier for vendors, your IP address, and your device model and iOS version. These events are sent whether or not you allow tracking. If you allow tracking in the iOS prompt, Meta also receives your device&rsquo;s advertising identifier.
            </p>
            <p className="mt-4">
              Meta never receives health data from the app: nothing from Apple Health, no lab value, no score, no check-in answer, nothing from your journal. Meta processes this data under its own privacy policy. You can change your tracking choice at any time in iOS Settings &rsaquo; Privacy &amp; Security &rsaquo; Tracking.
            </p>
          </section>

          {/* 7 */}
          <section>
            <h2 id="storage-and-security" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>7.</span>{" "}Storage &amp; Security
            </h2>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li>Data is stored on Supabase in the European Union (Ireland).</li>
              <li>Encrypted in transit (TLS 1.2 or higher) and at rest (AES-256).</li>
              <li>Row Level Security: each row in the database can be read only by the account it belongs to.</li>
              <li>Sign-in tokens are kept in the iOS Keychain on your device.</li>
              <li>File storage buckets are private; no health file is ever reachable through a public link.</li>
            </ul>
            <h3 className="mt-8 mb-3" style={H3_STYLE}>What stays on your iPhone</h3>
            <p>
              Some features keep their data on your iPhone only, tied to your account and erased when you delete it: your streak, badges, records, weekly challenges and reminder time, the habits you choose and their check marks, the water and the weigh-ins you log in Merios, your meals and their photos, your calorie target and weight goal, your treatment answer, the reason for an Away period, the cards you pin to Today and your Ask Merios conversations. Share cards (a workout, a night, your week or your year) are drawn on your iPhone; they leave it only if you send or save them yourself, and they never show blood results.
            </p>

            <h3 className="mt-8 mb-3" style={H3_STYLE}>Widgets, Siri and Apple Watch</h3>
            <p>
              If you add a Merios widget, use a Siri shortcut or use Merios on your Apple Watch, the numbers of the day that Merios already shows you are copied to a space shared with the widget on your iPhone, and sent to your Apple Watch over Apple&rsquo;s encrypted connection between your devices: last night&rsquo;s sleep and its phases and the water you logged, and, with Merios Plus, your Readiness, energy through the day and effort target. Without Merios Plus, the widgets and Siri show none of these three and say they are included in Merios Plus. These copies do not go to our servers.
            </p>
            <p className="mt-4">
              The Apple Watch app is part of Merios Plus: without a subscription, no health data is sent to your watch. On your watch, the Live screen reads your heart rate, heart rate variability, breathing rate, steps and exercise minutes from Apple Health on the watch itself, only while that screen is open; these readings are not stored or sent anywhere. The water and breathing sessions you log on your watch are sent to your iPhone and added to Merios there, like the ones you log in the app. When you open Merios on your watch, it can ask your iPhone to update these numbers; your iPhone does so only once it has been unlocked. If you turn on the Face ID lock in Merios, no value is shown outside the app, and Siri asks you to unlock your iPhone first. Signing out removes them from the widgets and from your watch.
            </p>

            <p className="mt-8">
              No system is perfectly secure. If a breach affecting your data occurs, we will notify you and the competent authorities as required by law.
            </p>
          </section>

          {/* 8 */}
          <section>
            <h2 id="legal-bases" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>8.</span>{" "}Legal Bases &amp; International Transfers
            </h2>
            <p className="mt-4">Where the GDPR or a similar law applies, we rely on:</p>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li><strong>Your explicit consent</strong> (GDPR Art. 9(2)(a)) for health data, Apple Health data and each AI feature. You give it in the app, feature by feature, and can withdraw it at any time; withdrawal does not affect processing done before it.</li>
              <li><strong>Performance of our contract with you</strong> for your account and subscription.</li>
              <li><strong>Our legitimate interests</strong> for crash diagnostics, product events and security, which never involve health values.</li>
              <li><strong>Legal obligations</strong>, for example keeping consent records.</li>
            </ul>
            <p className="mt-4">
              Your data is hosted in the EU. Some providers listed in Section 6 are based in the United States; where data is transferred there, we rely on the safeguards provided for by law, such as the European Commission&rsquo;s Standard Contractual Clauses or the provider&rsquo;s certification under the EU-U.S. Data Privacy Framework.
            </p>
          </section>

          {/* 9 */}
          <section>
            <h2 id="data-retention" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>9.</span> Data Retention
            </h2>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li>Your account and health data are kept as long as your account exists.</li>
              <li>Scanned lab report photos and PDFs are not kept on Merios&rsquo;s servers. OpenAI may keep them in its abuse-monitoring logs for up to 30 days (Section 4).</li>
              <li>Body scan reports: the values you save are kept as long as your account exists; the photo or file is not kept on Merios&rsquo;s servers.</li>
              <li>Free first report (app versions before 2.3): to count the same file only once, Merios keeps a fingerprint of each file read for free (a SHA-256 hash, from which the document cannot be rebuilt) for 24 hours. After that, only the date and number of free reads are kept, for the life of your account.</li>
              <li>When you delete your account in the app, your account and all its data are deleted permanently. Residual copies in encrypted backups are erased as those backups expire.</li>
              <li>AI request logs (without content) are kept for 12 months.</li>
              <li>Consent records are kept for the life of your account and 3 years after deletion, to prove what you agreed to.</li>
            </ul>
          </section>

          {/* 10 */}
          <section>
            <h2 id="your-rights" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>10.</span> Your Rights
            </h2>
            <p className="mt-4">Wherever you live, you can do most of this yourself in the app:</p>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li><strong>Access and portability:</strong> Settings &rsaquo; Export my data gives you a copy of the data in your account in a machine-readable format (JSON), including your body scan values.</li>
              <li><strong>Rectification:</strong> edit your profile, your journal and your biomarker values in the app.</li>
              <li><strong>Deletion:</strong> Settings &rsaquo; Delete my account erases your account and all its data, body scan values included, and the data Merios keeps on your iPhone.</li>
              <li><strong>Withdraw consent:</strong> Settings &rsaquo; Privacy &amp; Consents, feature by feature; Apple Health access from iOS Settings.</li>
              <li><strong>Objection and restriction</strong>, and any other right your local law gives you (including under the GDPR and US state privacy laws): write to <strong>privacy@merios.life</strong>. We answer within one month.</li>
            </ul>
            <p className="mt-4">
              You can also lodge a complaint with your local data protection authority.
            </p>
            <p className="mt-4">
              Merios is available in English, French, Spanish, German, Portuguese (Brazil), Italian and Arabic. This policy is written in English; if a translation differs, the English version applies.
            </p>
          </section>

          {/* 11 */}
          <section>
            <h2 id="website" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>11.</span> Our Website
            </h2>
            <p className="mt-4">
              merios.life is hosted by Vercel. We measure its audience with Vercel Web Analytics and Google Analytics (pages visited, referring site, approximate location, device and browser type). If you subscribe to the Baseline newsletter or use the contact form, we keep your email address and message to send the newsletter or answer you; every newsletter has an unsubscribe link. The free calculators on the site run in your browser. None of this is linked to your app account or health data.
            </p>
          </section>

          {/* 12 */}
          <section>
            <h2 id="childrens-privacy" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>12.</span>{" "}Children&rsquo;s Privacy
            </h2>
            <p className="mt-4">
              Merios is for adults 18 and older. The app asks for your date of birth before an account is created and blocks anyone under 18. If we learn that we hold data from someone under 18, we delete the account and its data. Parents or guardians can contact <strong>privacy@merios.life</strong>.
            </p>
          </section>

          {/* 13 */}
          <section>
            <h2 id="changes-to-this-policy" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>13.</span>{" "}Changes &amp; Version History
            </h2>
            <p className="mt-4">
              Each version of this policy has a number. When a change affects what data we process, where it goes or who has access, the app asks for your agreement: either it shows you what changed and asks you to accept the new version, or it asks your permission before you first use the feature concerned. Your choices are recorded. Other changes are announced on this page.
            </p>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li><strong>2.3.0 (December 28, 2026):</strong> written for Merios 2.3. New features described: Ask Merios, AI meal estimates and barcode lookup with Open Food Facts, body scan reports, treatments that affect your heart rate, widgets, Siri and the Apple Watch app, the 24-hour offer and the trial reminder. Merios can now read blood pressure, water, nutrition and running or cycling power from Apple Health, if you allow it. One permission now covers the AI features, and each can be turned off on its own. The list of what stays on your iPhone is complete, and product events are described in more detail (screens and features opened). The free first lab report ended with app version 2.3.</li>
              <li><strong>2.2.0 (November 24, 2026):</strong> advertising measurement with Meta: installs, app opens, account creation, trials and subscriptions, with technical identifiers (Section 6). Never any health data.</li>
              <li><strong>2.1.0 (November 5, 2026):</strong> the first lab report is read for free, and to count it Merios keeps a fingerprint of each file read for free for 24 hours, then only the date and number of free reads; streak, badges, records, weekly challenges and reminder time are kept on your iPhone only; product events never contain anything derived from Apple Health or lab results; Merios no longer reads blood pressure, blood glucose, lean body mass, walking heart rate, sleep apnea events, cervical mucus, intermenstrual bleeding or state of mind; notifications described. Nothing changed in the health data Merios collects or in who it is sent to.</li>
              <li><strong>2.0.1 (October 27, 2026):</strong> corrected how long OpenAI may keep the data we send it (up to 30 days in its abuse-monitoring logs, not zero retention) and removed the mention of a data processing agreement; stated that a scanned document is sent with any name or date of birth printed on it, and that the second automated pass runs only when a reading looks uncertain. Nothing changed in what Merios collects or where it sends it.</li>
              <li><strong>2.0.0 (September 2026):</strong> Merios 2.0. Import of up to 365 days of Apple Health history for daily scores and baselines; journal and cycle logging; reports written by an AI model from aggregated figures only and checked against our wellness charter; clarified that scanned lab report files are not stored.</li>
              <li><strong>1.2.0 (April 28, 2026):</strong> separate consent for AI insights.</li>
              <li><strong>1.1.0 (April 27, 2026):</strong> automated second pass re-checking lab report readings.</li>
              <li><strong>1.0.0 (April 11, 2026):</strong> first version.</li>
            </ul>
          </section>

          {/* 14 */}
          <section>
            <h2 id="contact-us" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>14.</span> Contact Us
            </h2>
            <p className="mt-4">
              Questions about this policy or your data:
            </p>
            <div className={`${legal.card} mt-6`}>
              <p className={legal.cardTitle}>
                Merios Health LLC
              </p>
              <p className="mt-2">
                Email: <strong>privacy@merios.life</strong>
              </p>
              <p className="mt-1">Wyoming, United States</p>
            </div>
          </section>
        </div>
      </LegalPageLayout>

      <Footer />
    </>
  );
}
