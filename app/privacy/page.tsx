import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy for the Hosanna Ministries mobile app and the devadasuhosanna.com website: what we collect, why, and the choices you have.',
  alternates: { canonical: '/privacy' },
}

const UPDATED = '7 December 2026'
const PHONE = '+91 94407 72772'
const WHATSAPP = 'https://wa.me/919440772772'

const SECTIONS = [
  { id: 'summary', title: 'In short' },
  { id: 'collect', title: 'What we collect' },
  { id: 'not-collect', title: 'What we do not collect' },
  { id: 'notifications', title: 'Notifications' },
  { id: 'device', title: 'Stored only on your phone' },
  { id: 'permissions', title: 'App permissions' },
  { id: 'third-party', title: 'Services we rely on' },
  { id: 'children', title: 'Children' },
  { id: 'choices', title: 'Your choices and deleting data' },
  { id: 'security', title: 'Security' },
  { id: 'changes', title: 'Changes to this policy' },
  { id: 'contact', title: 'Contact us' },
]

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-28 pt-10 text-xl font-black tracking-tight text-zinc-900 sm:text-2xl">
      {children}
    </h2>
  )
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FFFBF3] font-sans text-zinc-800 selection:bg-red-600/10">
      <section className="border-b border-amber-200/60 bg-gradient-to-b from-white to-[#FFF6E5] pt-32 pb-12 sm:pt-36">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/70 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-amber-700">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> App &amp; Website
          </span>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-zinc-900 sm:text-5xl">
            Privacy <span className="bg-gradient-to-r from-red-600 to-amber-500 bg-clip-text text-transparent">Policy</span>
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-zinc-600">
            This policy covers the <strong>Hosanna Ministries</strong> mobile app (Android and iPhone) and the website{' '}
            <strong>devadasuhosanna.com</strong>, run by Hosanna Ministries (Hosanna Mandir), Hanuman Junction &amp; Nuzvid,
            Andhra Pradesh, India.
          </p>
          <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-zinc-400">Last updated: {UPDATED}</p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-6 pb-24">
        {/* Contents */}
        <nav aria-label="Contents" className="mt-10 rounded-2xl border border-amber-200/70 bg-white p-5 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-400">Contents</p>
          <ol className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
            {SECTIONS.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-zinc-700 hover:text-red-700">
                  <span className="mr-2 text-zinc-400">{i + 1}.</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="space-y-4 text-[15px] leading-7 text-zinc-700 [&_li]:mt-1.5 [&_strong]:text-zinc-900 [&_ul]:list-disc [&_ul]:pl-5">
          <H2 id="summary">1. In short</H2>
          <ul>
            <li>You do <strong>not</strong> need an account. We never ask for your name, email or phone number in the app.</li>
            <li>We have <strong>no ads</strong> and <strong>no tracking or analytics</strong>, and we never sell or share your data.</li>
            <li>
              If you turn on notifications, we keep an anonymous notification code for your phone so we can send them. Nothing
              else.
            </li>
            <li>Prayer requests and messages are sent by you through WhatsApp. They are not stored by the app or the website.</li>
          </ul>
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-[14.5px] leading-7 text-zinc-700">
            <p className="font-bold text-zinc-900">తెలుగులో సంక్షిప్తంగా</p>
            <p className="mt-1">
              ఈ యాప్‌కు ఖాతా అవసరం లేదు. మేము మీ పేరు, ఫోన్ నంబర్ లేదా ఇమెయిల్ అడగము. ప్రకటనలు లేవు, మీ సమాచారాన్ని ఎవరికీ
              అమ్మము. నోటిఫికేషన్లు ఆన్ చేస్తే, వాటిని పంపడానికి మాత్రమే మీ ఫోన్‌కు ఒక అనామక కోడ్‌ను ఉంచుతాము. ప్రార్థన
              విన్నపాలు మీరే WhatsApp ద్వారా పంపుతారు; అవి యాప్‌లో నిల్వ చేయబడవు.
            </p>
          </div>

          <H2 id="collect">2. What we collect</H2>
          <p>
            <strong>Notification code (only if you turn notifications on).</strong> When you allow notifications, your phone gives the
            app a push token: a random code that lets us deliver a notification to that phone. We store:
          </p>
          <ul>
            <li>the push token,</li>
            <li>whether the phone is Android or iPhone,</li>
            <li>which notifications you chose (Live, ఉదయకాల దైవసందేశం, Today&rsquo;s Promise),</li>
            <li>the date it was last updated.</li>
          </ul>
          <p>
            This code does not reveal your name, number, contacts or location. We use it only to send the notifications you chose.
          </p>
          <p>
            <strong>Basic technical logs.</strong> Like every website and online service, our hosting providers keep short-lived
            server logs (such as IP address, device type and time of request) to keep the service running and safe. We do not use
            these logs to identify or profile you.
          </p>

          <H2 id="not-collect">3. What we do not collect</H2>
          <ul>
            <li>No name, email address or phone number in the app.</li>
            <li>No location, contacts, camera, microphone or call information.</li>
            <li>No advertising ID, no analytics, no ads and no tracking across other apps or websites.</li>
            <li>
              <strong>Prayer requests and contact messages:</strong> the form only prepares a WhatsApp message. You choose to send it
              in WhatsApp to the church&rsquo;s number, and it is then handled under WhatsApp&rsquo;s privacy policy. The app and
              the website do not save what you type.
            </li>
          </ul>

          <H2 id="notifications">4. Notifications</H2>
          <p>
            Notifications tell you when the church goes live on YouTube, when a new ఉదయకాల దైవసందేశం is posted, and when
            Today&rsquo;s Promise is uploaded. The app asks permission the first time you open it. You can turn each type on or off
            any time in <strong>☰ More → Notifications</strong>, or turn all of them off in your phone&rsquo;s settings.
          </p>
          <p>
            When you turn notifications off in the app, your notification code is deleted from our list. Codes for phones that
            uninstall the app are removed automatically.
          </p>

          <H2 id="device">5. Stored only on your phone</H2>
          <p>
            Some things are saved <strong>on your phone only</strong> so the app works the way you left it: Bible bookmarks and
            highlights, your last reading place, your Bible version, text size and reading colour, your notification choices, and saved copies of recent content so
            it opens quickly. The Telugu and
            English Bibles are built into the app and work offline. This information never leaves your phone, and it is erased when
            you uninstall the app or clear its data.
          </p>

          <H2 id="permissions">6. App permissions</H2>
          <ul>
            <li>
              <strong>Notifications:</strong> to show Live, ఉదయకాల and Promise alerts. Optional.
            </li>
            <li>
              <strong>Photos / storage:</strong> asked only when you tap <em>Download</em>, to save a promise poster or gallery
              photo to your phone. The app does not read your existing photos.
            </li>
            <li>
              <strong>Internet:</strong> to load videos, posters, the gallery and updates.
            </li>
          </ul>

          <H2 id="third-party">7. Services we rely on</H2>
          <p>We use these trusted services to run the app and website. Each has its own privacy policy:</p>
          <ul>
            <li>
              <strong>YouTube (Google)</strong> plays the church&rsquo;s videos and live streams. When you watch a video, YouTube
              may collect data under the{' '}
              <a className="text-red-700 underline" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
                Google Privacy Policy
              </a>
              .
            </li>
            <li>
              <strong>Expo and Firebase Cloud Messaging (Google) / Apple Push Notification service</strong> deliver notifications to
              your phone.
            </li>
            <li>
              <strong>Cloudflare</strong> hosts the small service that keeps the list of notification codes.
            </li>
            <li>
              <strong>Vercel</strong> hosts the website and the posters, photos and updates the app shows.
            </li>
            <li>
              <strong>WhatsApp</strong> carries prayer requests and messages that you choose to send.
            </li>
          </ul>
          <p>We do not sell, rent or trade any information to anyone.</p>

          <H2 id="children">8. Children</H2>
          <p>
            The app is suitable for all ages and is made for families and church members. We do not knowingly collect personal
            information from children, and the app has no accounts, chat or ads.
          </p>

          <H2 id="choices">9. Your choices and deleting data</H2>
          <ul>
            <li>Turn notifications off in the app or in phone settings. This deletes your notification code from our list.</li>
            <li>Uninstall the app to remove everything stored on your phone.</li>
            <li>
              To ask us anything about your data, or to have something removed, contact us using the details below. We will respond
              within 30 days.
            </li>
          </ul>

          <H2 id="security">10. Security</H2>
          <p>
            All connections between the app, the website and our services use encrypted HTTPS. We keep only the minimum
            information needed and limit who can access it.
          </p>

          <H2 id="changes">11. Changes to this policy</H2>
          <p>
            If we change this policy, we will update this page and the &ldquo;Last updated&rdquo; date above.
          </p>

          <H2 id="contact">12. Contact us</H2>
          <p>
            <strong>Hosanna Ministries (Hosanna Mandir)</strong>
            <br />
            Hanuman Junction &amp; Nuzvid, Andhra Pradesh, India
            <br />
            Phone:{' '}
            <a className="text-red-700 underline" href="tel:+919440772772">
              {PHONE}
            </a>
            <br />
            WhatsApp:{' '}
            <a className="text-red-700 underline" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              {PHONE}
            </a>
          </p>

          <div className="pt-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#B81414] to-[#9A0F0F] px-5 py-3 text-[12px] font-bold uppercase tracking-widest text-white shadow-md transition hover:scale-[1.01]"
            >
              ← Back to Home
            </Link>
          </div>
        </article>
      </div>
    </div>
  )
}
