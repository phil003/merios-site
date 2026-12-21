import { Metadata } from 'next';
import Link from "next/link";
import Footer from "@/components/Footer";
import LegalPageLayout, { type TocItem } from "@/components/ui/LegalPageLayout";
import legal from "@/components/legal/legalBody.module.css";
import { BreadcrumbSchema } from "@/components/StructuredData";

// Terms of Service v2.3.0: ONE text for the app and the website (Merios 2.3).
// The app opens this page (meryos `src/app/legal/terms.tsx`, as for /privacy since 2.1)
// and the paywall's "Terms" link points here. Source of the wording:
// Desktop/Merios/app/AMELIORATION_2.3/CONDITIONS_UNIFIEES_2.3.md.
// Bump TERMS_VERSION, TERMS_DATE and the history in Section 19 together.
// Typography: curly quotes and apostrophes; hyphens inside words are U+2011
// (non-breaking), so a term never splits across two lines.
const TERMS_VERSION = "2.3.0";
const TERMS_DATE = "December 21, 2026";
const TERMS_DATE_ISO = "2026-12-21";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    `Merios Terms of Service (v${TERMS_VERSION}): Merios Plus subscriptions billed by Apple, AI features, your data, and why Merios is a wellness platform, not medical care.`,
  alternates: {
    canonical: "https://merios.life/terms",
  },
  openGraph: {
    title: "Terms of Service",
    description:
      `Merios Terms of Service (v${TERMS_VERSION}): one text for the app and the website.`,
    url: "https://merios.life/terms",
    type: "website",
  },
};

const tocItems: TocItem[] = [
  { id: "about-these-terms", label: "About These Terms" },
  { id: "service-description", label: "What Merios Is" },
  { id: "medical-disclaimer", label: "Medical Disclaimer" },
  { id: "user-accounts", label: "Your Account" },
  { id: "free-and-plus", label: "Merios Free & Merios Plus" },
  { id: "subscriptions-and-billing", label: "Subscriptions & Billing" },
  { id: "ai-features", label: "AI Features" },
  { id: "apple-health-and-devices", label: "Apple Health, Apple Watch & Other Devices" },
  { id: "user-content-and-data", label: "Your Data" },
  { id: "prohibited-uses", label: "Acceptable Use" },
  { id: "intellectual-property", label: "Intellectual Property" },
  { id: "third-party-services", label: "Third-Party Services" },
  { id: "changes-to-the-service", label: "Changes to the Service" },
  { id: "limitation-of-liability", label: "Disclaimers & Limitation of Liability" },
  { id: "termination", label: "Suspension & Termination" },
  { id: "governing-law", label: "Governing Law & Disputes" },
  { id: "app-store-terms", label: "App Store Terms" },
  { id: "general", label: "General" },
  { id: "changes-and-version-history", label: "Changes to These Terms & Version History" },
  { id: "contact-and-support", label: "Contact & Support" },
];

const termsLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Merios Terms of Service",
  url: "https://merios.life/terms",
  version: TERMS_VERSION,
  dateModified: TERMS_DATE_ISO,
  publisher: {
    "@type": "Organization",
    name: "Merios Health LLC",
    url: "https://merios.life",
  },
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

export default function TermsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://merios.life" },
          { name: "Terms", url: "https://merios.life/terms" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(termsLd) }}
      />
      <LegalPageLayout
        eyebrow="Terms"
        title="Terms of Service"
        subline={`Version ${TERMS_VERSION}`}
        lastUpdated={TERMS_DATE}
        tocItems={tocItems}
      >
        <div className={legal.body}>
          {/* Intro */}
          <section>
            <p>
              These Terms of Service (“Terms”) are an agreement between you and Merios Health LLC, a limited liability company registered in Wyoming, United States (“Merios,” “we,” “us”). They apply to the Merios iPhone app, its Apple Watch app, widgets and shortcuts, and the merios.life website (together, the “Service”). This is version {TERMS_VERSION}, in effect since {TERMS_DATE}. The same text applies in the app and on this website.
            </p>
            <div className={`${legal.card} ${legal.note} mt-6`}>
              <p>
                <strong>Merios is a wellness platform, not a medical service.</strong> Merios is not a medical device. It does not provide medical advice and does not diagnose, treat, cure or prevent any disease. Its scores, readings and estimates are algorithmic calculations, not clinically validated measurements. Always talk to a qualified healthcare professional before making health decisions. In an emergency, call your local emergency number.
              </p>
            </div>
            <div className={`${legal.card} mt-6`}>
              <p className={legal.cardTitle}>The short version</p>
              <ul className="mt-3 space-y-2 list-disc pl-5">
                <li>Merios helps you read your own health data. It is a wellness platform, not medical care (Sections 2 and 3).</li>
                <li>Merios is free to download. Merios Plus is an optional auto‑renewable subscription billed by Apple, which you manage or cancel in your Apple ID settings (Sections 5 and 6).</li>
                <li>The AI features (Ask Merios, reading a lab report or a body scan, estimating a meal, writing your monthly report) are optional, need your permission, and can be wrong: check what they give you (Section 7).</li>
                <li>Your data stays yours. We never sell it and never use your health data for advertising. You can export or delete it from the app (Section 9).</li>
                <li>You must be 18 or older (Section 4).</li>
                <li>These Terms are governed by the laws of Wyoming, United States, without taking away the consumer rights your local law gives you (Section 16).</li>
              </ul>
              <p className="mt-3">This summary is here to help; the full Terms below are what apply.</p>
            </div>
          </section>

          {/* 1 */}
          <section>
            <h2 id="about-these-terms" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>1.</span> About These Terms
            </h2>
            <p className="mt-4">
              These Terms are a binding agreement between you and Merios Health LLC. You accept them when you create a Merios account or use the Service. If you do not agree, do not use the Service.
            </p>
            <p className="mt-4">
              Three documents work together:
            </p>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li><strong>These Terms</strong>, which set the rules for using Merios.</li>
              <li><strong>Our <Link href="/privacy" className={legal.link}>Privacy Policy</Link></strong>, which explains what data we collect, why, who processes it on our behalf and how you stay in control of it. Where these Terms mention your data, the Privacy Policy gives the detail, and it prevails if the two ever differ.</li>
              <li><strong>Apple’s Licensed Application End User License Agreement</strong> (the “<a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" className={legal.link} rel="noopener noreferrer">Standard EULA</a>”), under which the app is licensed to you through the App Store. These Terms add to it (Section 17).</li>
            </ul>
          </section>

          {/* 2 */}
          <section>
            <h2 id="service-description" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>2.</span> What Merios Is
            </h2>
            <p className="mt-4">
              Merios is a preventive health platform for your own wellness. It brings together the data you choose to share (your Apple Health data, the lab results you enter or scan, and what you log in the app) and helps you understand it: daily scores and readings, your usual levels, trends over time, explanations in plain language, and answers to your questions about your own numbers.
            </p>
            <p className="mt-4">
              Many figures in Merios are estimates calculated by our algorithms from your data: for example your Readiness, your energy, your sleep need, your biological age, your calorie target, meal estimates, and the values marked “Estimated” when no device was worn. They depend on the data available and on the devices that recorded it, and they can be incomplete or wrong.
            </p>
            <p className="mt-4">
              Merios describes; you decide. Merios does not prescribe anything and never gives advice about medication or doses.
            </p>
          </section>

          {/* 3 */}
          <section>
            <h2 id="medical-disclaimer" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>3.</span> Medical Disclaimer
            </h2>
            <p className="mt-4">
              <strong>Merios is not a medical device and is not a medical service.</strong> It is not intended to diagnose, treat, cure or prevent any disease or medical condition. Nothing in the Service is medical advice, and using it does not create a doctor‑patient or any other healthcare relationship.
            </p>
            <p className="mt-4">
              Reference ranges in Merios come from your lab report or from published references. Whether a value falls inside or outside a range is information to discuss with a healthcare professional, not a diagnosis.
            </p>
            <p className="mt-4">
              Always talk to a qualified healthcare professional about your results and your symptoms, and before changing your diet, exercise, sleep, supplements or medication. Never ignore professional medical advice, or delay seeking it, because of something you read in Merios.
            </p>
            <p className="mt-4">
              Readiness, effort and activity suggestions describe how your day looks in your data; they are not a training prescription. Stop any activity that makes you feel unwell.
            </p>
            <p className="mt-4">
              <strong>In an emergency, call your local emergency number. Do not rely on Merios in an emergency.</strong>
            </p>
          </section>

          {/* 4 */}
          <section>
            <h2 id="user-accounts" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>4.</span> Your Account
            </h2>
            <p className="mt-4">
              You must be at least 18 years old to use Merios. The app asks for your date of birth and does not let anyone under 18 create an account.
            </p>
            <p className="mt-4">
              You can create an account with Sign in with Apple or with an email address. You agree to:
            </p>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li>keep one account per person, and use it only for yourself and your own data;</li>
              <li>give accurate information and keep it up to date (your date of birth and sex change how your data is read);</li>
              <li>keep your sign‑in details confidential, as you are responsible for what happens under your account;</li>
              <li>tell us at support@merios.life if you think someone else has accessed your account.</li>
            </ul>
          </section>

          {/* 5 */}
          <section>
            <h2 id="free-and-plus" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>5.</span> Merios Free & Merios Plus
            </h2>
            <p className="mt-4">
              Merios is free to download, and its free version does not expire. Merios Plus is an optional paid subscription that adds features. Before you subscribe, the app shows which features are part of Merios Plus: they carry the Plus mark, and tapping one opens the Merios Plus screen.
            </p>
            <p className="mt-4">
              Some Merios Plus features can be tried for free a limited number of times, for example your first three Ask Merios questions. Our servers count these free uses.
            </p>
            <p className="mt-4">
              Some features need data or devices you may not have. For example, Readiness needs Merios Plus and an Apple Watch or a ring worn at night whose data reaches Apple Health.
            </p>
            <p className="mt-4">
              The features included in the free version and in Merios Plus may change over time (Section 13). If your subscription ends, your data stays in your account and Merios Plus features are locked again; reports already written for you stay readable.
            </p>
          </section>

          {/* 6 */}
          <section>
            <h2 id="subscriptions-and-billing" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>6.</span> Subscriptions & Billing
            </h2>
            <p className="mt-4">
              Merios Plus is an auto‑renewable subscription sold through Apple’s App Store. Apple processes every payment; we never receive your payment card details.
            </p>
            <h3 className="mt-8 mb-3" style={H3_STYLE}>
              Plans and prices
            </h3>
            <p>
              Merios Plus is offered with a billing period of one week, one month or one year, depending on what is available in your country. The Merios Plus screen shows the length and price of each plan, in your currency, as read from the App Store, before you buy. Taxes are handled by Apple.
            </p>
            <h3 className="mt-8 mb-3" style={H3_STYLE}>
              Payment
            </h3>
            <p>
              Payment is charged to your Apple ID account when you confirm the purchase or, if you start a free trial, when the trial ends.
            </p>
            <h3 className="mt-8 mb-3" style={H3_STYLE}>
              Automatic renewal
            </h3>
            <p>
              Your subscription renews automatically for the same period unless you turn off auto‑renew at least 24 hours before the end of the current period. Your Apple ID account is charged for the renewal within the 24 hours before the current period ends.
            </p>
            <h3 className="mt-8 mb-3" style={H3_STYLE}>
              Free trial
            </h3>
            <p>
              Where a free trial is offered (currently on the annual plan), its length and the price that follows are shown before you start it. Unless you cancel at least 24 hours before the trial ends, it becomes a paid subscription and you are charged when it ends. Apple decides who is eligible: a free trial is generally available only once per Apple ID. Any unused part of a free trial ends if you buy a subscription.
            </p>
            <h3 className="mt-8 mb-3" style={H3_STYLE}>
              Special offers
            </h3>
            <p>
              We may occasionally offer an account Merios Plus at a different price, for example the annual plan at a lower price for 24 hours. The offer screen shows the price, how long the offer is available, whether it includes a free trial and the renewal price before you buy. An offer’s time window starts when the offer is first shown, is kept by our servers and does not restart. Unless the offer screen says otherwise, an offer has no free trial: you are charged when you buy it. Offers are personal to the account they are shown to.
            </p>
            <h3 className="mt-8 mb-3" style={H3_STYLE}>
              Price changes
            </h3>
            <p>
              We may change the price of Merios Plus. A price change never applies to a period you have already paid for. Apple tells you about a price increase before it applies and, where Apple’s rules require it, asks for your agreement; if you do not agree, your subscription ends at the end of the current period.
            </p>
            <h3 className="mt-8 mb-3" style={H3_STYLE}>
              Managing and cancelling
            </h3>
            <p>
              You can manage or cancel your subscription at any time in your iPhone’s Settings › [your name] › Subscriptions, or in the App Store. Cancelling stops the next renewal: you keep Merios Plus until the end of the period you have paid for. Deleting the app or your Merios account does not cancel your subscription.
            </p>
            <h3 className="mt-8 mb-3" style={H3_STYLE}>
              Refunds
            </h3>
            <p>
              Refunds are handled by Apple, under Apple’s policies; you can request one at reportaproblem.apple.com. We cannot issue refunds ourselves.
            </p>
            <h3 className="mt-8 mb-3" style={H3_STYLE}>
              Restoring purchases
            </h3>
            <p>
              If you reinstall Merios or change iPhone, use Restore purchases, on the Merios Plus screen or in the app’s settings, while signed in to the App Store with the same Apple ID.
            </p>
            <h3 className="mt-8 mb-3" style={H3_STYLE}>
              Subscription status
            </h3>
            <p>
              We use RevenueCat to know the status of your subscription. What RevenueCat receives is described in Section 6 of our <Link href="/privacy#service-providers" className={legal.link}>Privacy Policy</Link>.
            </p>
          </section>

          {/* 7 */}
          <section>
            <h2 id="ai-features" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>7.</span> AI Features
            </h2>
            <p className="mt-4">
              Some features use artificial intelligence from a third‑party provider, as described in our <Link href="/privacy#ai-processing" className={legal.link}>Privacy Policy</Link>:
            </p>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li>Ask Merios, which answers questions about your own numbers;</li>
              <li>reading the values from a lab report, or from a body scan report such as a DEXA scan, a resting metabolism test or a VO2 max test, that you photograph or choose as a PDF;</li>
              <li>estimating what a meal contains from a photo or a description;</li>
              <li>writing your monthly report.</li>
            </ul>
            <p className="mt-4">
              Each AI feature is optional. The app asks for your permission before your data is first sent to the AI provider, and you can withdraw it at any time, feature by feature, in the app’s privacy settings. What is sent, to whom and for how long it may be kept is set out in the Privacy Policy.
            </p>
            <p className="mt-4">
              AI can make mistakes. In particular:
            </p>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li>check every value read from a document against the original before you save it; you can correct any value;</li>
              <li>meal contents, calories and nutrients are estimates;</li>
              <li>Ask Merios answers from the numbers Merios already has about you. It does not give medical advice, a diagnosis or advice about medication or doses, and when a question describes urgent symptoms it tells you to call your local emergency number or get medical help;</li>
              <li>do not rely on an AI output as medical advice, or as the only basis for a decision about your health.</li>
            </ul>
            <p className="mt-4">
              AI features have usage limits so that the Service stays available to everyone. When you reach one, the app tells you.
            </p>
            <p className="mt-4">
              Only submit documents and photos that are yours or that you have the right to share.
            </p>
          </section>

          {/* 8 */}
          <section>
            <h2 id="apple-health-and-devices" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>8.</span> Apple Health, Apple Watch & Other Devices
            </h2>
            <p className="mt-4">
              Merios reads Apple Health data only with your permission, and only the types of data you allow. You can stop access at any time in iOS Settings › Health › Data Access & Devices › Merios. How Merios uses and protects Apple Health data is set out in Section 5 of our <Link href="/privacy#apple-health" className={legal.link}>Privacy Policy</Link>.
            </p>
            <p className="mt-4">
              The Merios Apple Watch app is part of Merios Plus and works with the Merios app on your iPhone.
            </p>
            <p className="mt-4">
              Data recorded by an Apple Watch, a ring or another device or app comes from its maker. Merios uses it as it arrives in Apple Health and cannot guarantee its accuracy. When no device was worn, some values are estimated from your day and marked “Estimated.”
            </p>
          </section>

          {/* 9 */}
          <section>
            <h2 id="user-content-and-data" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>9.</span> Your Data
            </h2>
            <p className="mt-4">
              <strong>Your data is yours.</strong> You keep all rights to the health data, lab results, notes and other content you add to Merios (“Your Content”).
            </p>
            <p className="mt-4">
              <strong>What you allow us to do with it.</strong> You give Merios Health LLC a limited, non‑exclusive, royalty‑free permission to host, copy, process and display Your Content only to provide the Service to you, as described in our <Link href="/privacy" className={legal.link}>Privacy Policy</Link>: for example to store it, to compute your scores and readings, and to send it to a service provider when a feature you use needs it. This permission ends when Your Content is deleted, subject to the retention periods in Section 9 of the Privacy Policy.
            </p>
            <p className="mt-4">
              <strong>What we never do.</strong> We never sell your data, and we never use your health data for advertising or marketing.
            </p>
            <p className="mt-4">
              <strong>You stay in control.</strong> From the app, you can export a copy of your data, correct what you entered, withdraw each consent, and delete your account and all its data. See Section 10 of our <Link href="/privacy#your-rights" className={legal.link}>Privacy Policy</Link>.
            </p>
            <p className="mt-4">
              <strong>Data kept on your iPhone.</strong> Some of what you use in Merios is kept only on your iPhone, as the Privacy Policy describes. We cannot recover data that existed only on a device that was lost or from which the app was deleted.
            </p>
            <p className="mt-4">
              <strong>What you enter.</strong> You are responsible for the values you enter or confirm. Readings calculated from wrong values will be wrong.
            </p>
          </section>

          {/* 10 */}
          <section>
            <h2 id="prohibited-uses" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>10.</span> Acceptable Use
            </h2>
            <p className="mt-4">
              Merios is for your own personal, non‑commercial wellness. You agree not to:
            </p>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li>use the Service for anything illegal, or in a way that infringes someone else’s rights;</li>
              <li>add another person’s health data or documents without their permission;</li>
              <li>misrepresent who you are, share your account or let someone else use it;</li>
              <li>access, or try to access, the Service, its systems or other users’ data without authorization, or get around its security, its usage limits or its paid features;</li>
              <li>upload malware or anything designed to harm the Service;</li>
              <li>scrape, crawl or extract data from the Service by automated means;</li>
              <li>copy, modify, reverse engineer or decompile the Service, except where the law allows it despite this restriction;</li>
              <li>use the Service, its content or its outputs to build a competing product;</li>
              <li>try to make an AI feature produce content outside its purpose, or present what it produces as medical advice;</li>
              <li>harass, abuse or threaten our team.</li>
            </ul>
            <p className="mt-4">
              If you break these rules, we may limit, suspend or close your account (Section 15).
            </p>
          </section>

          {/* 11 */}
          <section>
            <h2 id="intellectual-property" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>11.</span> Intellectual Property
            </h2>
            <p className="mt-4">
              The Service, including the app, its design, its texts and explanations, its scores and algorithms, the website, and the Merios name and logo, belongs to Merios Health LLC or its licensors and is protected by intellectual property laws. You may use the app for your personal use under Apple’s Standard EULA and these Terms; no other right is transferred to you.
            </p>
            <p className="mt-4">
              If you send us feedback or ideas, we may use them freely, without any obligation to you.
            </p>
            <p className="mt-4">
              Apple, Apple Watch, Apple Health, iPhone and App Store are trademarks of Apple Inc. Merios is not made, sponsored or endorsed by Apple.
            </p>
          </section>

          {/* 12 */}
          <section>
            <h2 id="third-party-services" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>12.</span> Third‑Party Services
            </h2>
            <p className="mt-4">
              The Service relies on, or links to, services run by others, such as the App Store, Apple Health and Sign in with Apple, and the service providers listed in our <Link href="/privacy#service-providers" className={legal.link}>Privacy Policy</Link>. Those services have their own terms and privacy policies, and we are not responsible for them. A link to another website is not an endorsement.
            </p>
          </section>

          {/* 13 */}
          <section>
            <h2 id="changes-to-the-service" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>13.</span> Changes to the Service
            </h2>
            <p className="mt-4">
              Merios evolves. We may add, change or remove features, and change which features are free and which are part of Merios Plus. When a change significantly reduces what Merios Plus includes, we tell you in the app before it applies, and you can cancel your subscription in your Apple ID settings.
            </p>
            <p className="mt-4">
              We work to keep the Service available, but we do not guarantee that it will always be available, uninterrupted or free of errors. Some features depend on third parties, such as Apple Health, the App Store or our AI provider, and may stop working when those services change.
            </p>
            <p className="mt-4">
              If we decide to stop the Service entirely, we will tell you in advance, in the app or by email, so that you have time to export your data.
            </p>
          </section>

          {/* 14 */}
          <section>
            <h2 id="limitation-of-liability" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>14.</span> Disclaimers & Limitation of Liability
            </h2>
            <p className="mt-4">
              <strong>As is.</strong> To the fullest extent permitted by law, the Service is provided “as is” and “as available,” without warranties of any kind, express or implied, including merchantability, fitness for a particular purpose, accuracy and non‑infringement. We do not guarantee the accuracy of scores, readings, estimates, AI outputs or values read from documents.
            </p>
            <p className="mt-4">
              <strong>Limitation of damages.</strong> To the fullest extent permitted by law, Merios Health LLC and its officers, employees and agents are not liable for any indirect, incidental, special, consequential or punitive damages, or for any loss of profits, data or use, even if advised of the possibility of such damages. We are not liable for decisions you make based on information shown in the Service.
            </p>
            <p className="mt-4">
              <strong>Maximum liability.</strong> Our total liability to you for all claims relating to the Service is limited to the amount you paid for Merios Plus, if any, in the 12 months before the claim.
            </p>
            <p className="mt-4">
              <strong>What these limits do not cover.</strong> Nothing in these Terms excludes or limits any liability that cannot be excluded or limited under the law that applies to you. Some jurisdictions do not allow certain exclusions or limitations, so some of the limits above may not apply to you.
            </p>
          </section>

          {/* 15 */}
          <section>
            <h2 id="termination" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>15.</span> Suspension & Termination
            </h2>
            <p className="mt-4">
              <strong>By you.</strong> You can stop using Merios at any time and delete your account from the app’s settings, or by writing to support@merios.life. Deleting your account does not cancel your Merios Plus subscription: cancel it in your Apple ID settings (Section 6).
            </p>
            <p className="mt-4">
              <strong>By us.</strong> We may suspend or close your account if you seriously or repeatedly break these Terms, use the Service illegally, or put the Service or other people at risk. When we can, we tell you first and explain why.
            </p>
            <p className="mt-4">
              <strong>What happens next.</strong> When an account is closed, your right to use the Service ends and your data is deleted as described in Section 9 of our <Link href="/privacy#data-retention" className={legal.link}>Privacy Policy</Link>: your account and all its data are deleted permanently, and residual copies in encrypted backups are erased as those backups expire. The sections that by their nature should continue to apply, including Sections 3, 11, 14 and 16, do so.
            </p>
          </section>

          {/* 16 */}
          <section>
            <h2 id="governing-law" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>16.</span> Governing Law & Disputes
            </h2>
            <p className="mt-4">
              These Terms are governed by the laws of the State of Wyoming, United States, without regard to its conflict‑of‑laws rules. Any dispute arising from these Terms or the Service is subject to the exclusive jurisdiction of the courts of Wyoming.
            </p>
            <p className="mt-4">
              If you use Merios as a consumer, nothing in these Terms takes away the protection of the mandatory laws of the country where you live, and you may also bring a claim before the courts of that country where its law allows it.
            </p>
            <p className="mt-4">
              Before starting a formal dispute, please write to legal@merios.life: most problems can be solved quickly that way.
            </p>
          </section>

          {/* 17 */}
          <section>
            <h2 id="app-store-terms" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>17.</span> App Store Terms
            </h2>
            <p className="mt-4">
              The Merios app is distributed through Apple’s App Store. In addition to the rest of these Terms:
            </p>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li>These Terms are between you and Merios Health LLC only, not Apple. Merios Health LLC, not Apple, is solely responsible for the app and its content.</li>
              <li>Your license to use the app is limited to Apple‑branded devices that you own or control, as permitted by the Usage Rules of the App Store Terms of Service, and is also governed by Apple’s <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" className={legal.link} rel="noopener noreferrer">Standard EULA</a>.</li>
              <li>Apple has no obligation to provide any maintenance or support for the app. Support is provided by Merios Health LLC at support@merios.life.</li>
              <li>If the app fails to conform to any applicable warranty, you may notify Apple, and Apple will refund the purchase price of the app, if any. To the maximum extent permitted by law, Apple has no other warranty obligation with respect to the app. Any other claims, losses, liabilities, damages, costs or expenses resulting from a failure to conform to a warranty are the responsibility of Merios Health LLC, to the extent they are not excluded by these Terms.</li>
              <li>Merios Health LLC, not Apple, is responsible for addressing any claims by you or a third party relating to the app or your use of it, including product liability claims, claims that the app fails to meet a legal or regulatory requirement, and claims under consumer protection, privacy or similar laws.</li>
              <li>If a third party claims that the app or your use of it infringes its intellectual property rights, Merios Health LLC, not Apple, is responsible for the investigation, defense, settlement and discharge of that claim.</li>
              <li>You confirm that you are not located in a country subject to a U.S. Government embargo or designated by the U.S. Government as a “terrorist supporting” country, and that you are not on any U.S. Government list of prohibited or restricted parties.</li>
              <li>You must comply with the third‑party terms that apply when you use the app, such as your mobile carrier’s.</li>
              <li>Apple and its subsidiaries are third‑party beneficiaries of these Terms and, once you accept them, have the right to enforce them against you.</li>
            </ul>
          </section>

          {/* 18 */}
          <section>
            <h2 id="general" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>18.</span> General
            </h2>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li><strong>Entire agreement.</strong> These Terms, together with the Privacy Policy and Apple’s Standard EULA, are the whole agreement between you and us about the Service.</li>
              <li><strong>Severability.</strong> If a court finds part of these Terms unenforceable, the rest still applies.</li>
              <li><strong>No waiver.</strong> If we do not enforce a right straight away, we do not give it up.</li>
              <li><strong>Assignment.</strong> You may not transfer your rights under these Terms. We may transfer ours, for example as part of a merger or a sale of our business, as long as your rights under these Terms are not reduced.</li>
              <li><strong>Notices.</strong> We may contact you in the app or at the email address of your account.</li>
              <li><strong>Language.</strong> These Terms are written in English. If we provide a translation, the English version applies where they differ, to the extent the law allows.</li>
            </ul>
          </section>

          {/* 19 */}
          <section>
            <h2 id="changes-and-version-history" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>19.</span> Changes to These Terms & Version History
            </h2>
            <p className="mt-4">
              Each version of these Terms has a number and a date, and applies from that date. When a change materially affects your rights, for example how you are billed, what happens to your data or the law that applies, we tell you in the app or by email before it takes effect. If you keep using the Service after a change takes effect, you accept the new version; if you do not agree, you can stop using Merios and delete your account.
            </p>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              <li><strong>{TERMS_VERSION} ({TERMS_DATE}):</strong> one text for the app and this website, written for Merios 2.3. It describes Merios Plus plans, free trials, special offers and billing by Apple; the AI features, including Ask Merios and meal estimates; Apple Health, the Apple Watch app and estimated values; what we do and never do with your data; and Apple’s App Store terms. The governing law is Wyoming, United States, in the app and on the website.</li>
              <li><strong>Website version of November 26, 2026:</strong> subscriptions billed through Apple.</li>
              <li><strong>1.1.0 (April 27, 2026):</strong> the terms shown in the app until Merios 2.3.</li>
            </ul>
          </section>

          {/* 20 */}
          <section>
            <h2 id="contact-and-support" className={legal.h2} style={H2_STYLE}>
              <span className={legal.num}>20.</span> Contact & Support
            </h2>
            <p className="mt-4">
              Questions about these Terms, or need help:
            </p>
            <div className={`${legal.card} mt-6`}>
              <p className={legal.cardTitle}>Merios Health LLC</p>
              <p className="mt-2"><strong>Support:</strong> support@merios.life</p>
              <p className="mt-1"><strong>Legal:</strong> legal@merios.life</p>
              <p className="mt-1"><strong>Privacy:</strong> privacy@merios.life</p>
              <p className="mt-1">Wyoming, United States</p>
            </div>
            <p className="mt-4">
              By using Merios, you confirm that you have read and understood these Terms and our <Link href="/privacy" className={legal.link}>Privacy Policy</Link>, and you agree to these Terms.
            </p>
          </section>
        </div>
      </LegalPageLayout>
      <Footer />
    </>
  );
}
