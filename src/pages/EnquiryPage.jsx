import { Clock, MapPin, Mail } from "lucide-react"
import CalendlyEmbed from "../components/CalendlyEmbed"
import ContactDetailValue from "../components/ui/ContactDetailValue"
import Reveal from "../components/ui/Reveal"
import SectionHeading from "../components/ui/SectionHeading"
import { enquiryPages } from "../content/enquiry"
import { contactDetails } from "../content/site"
import PageFrame from "../layout/PageFrame"

const detailIcons = {
  "Registered office": MapPin,
  "Business email": Mail,
  "Business hours": Clock,
}

const bookingSteps = [
  { title: "Choose a time", body: "Open slots are shown in your own timezone." },
  { title: "Leave your details", body: "Your name and email stay with the booking." },
  { title: "Meet Apex Point", body: "A confirmation arrives with the time you picked." },
]

export default function EnquiryPage({ intent }) {
  const page = enquiryPages[intent]

  return (
    <PageFrame
      bare
      eyebrow={page.eyebrow}
      title={page.title}
      summary={page.summary}
      documentTitle={page.documentTitle}
      metaDescription={page.metaDescription}
      breadcrumbs={
        intent === "general"
          ? [{ label: "Home", to: "/" }, { label: "Contact Us" }]
          : [{ label: "Home", to: "/" }, { label: "Contact Us", to: "/contact-us" }, { label: page.title }]
      }
    >
      <section className="bg-mist" aria-labelledby="book-heading">
        <div className="mx-auto grid max-w-8xl items-start gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <SectionHeading
              id="book-heading"
              eyebrow="Book a time"
              title="Choose a time that suits you."
              intro="Reserve a conversation with Apex Point. The scheduler confirms the time as soon as you finish."
            />
            <ol className="mt-8 space-y-5">
              {bookingSteps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-sm bg-navy text-sm font-bold text-white tabular-nums">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-navy">{step.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-navy/70">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h2 className="mt-10 text-sm font-semibold tracking-[0.14em] text-navy uppercase">Company details</h2>
            <ul className="mt-4 space-y-3">
              {contactDetails.map((detail) => {
                const Icon = detailIcons[detail.label] ?? Mail
                return (
                  <li key={detail.label} className="flex items-start gap-3 text-sm">
                    <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" />
                    <span>
                      <span className="block text-navy/60">{detail.label}</span>
                      <ContactDetailValue
                        detail={detail}
                        linkClassName="inline-flex min-h-11 items-center font-medium text-navy transition-colors duration-200 hover:text-blue"
                        plainClassName="inline-flex min-h-11 items-center font-medium text-navy"
                      />
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>

          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="overflow-hidden rounded-md border border-navy/10 bg-white shadow-[0_24px_60px_-28px_rgba(0,20,73,0.35)]">
              <div className="h-px bg-gold" aria-hidden="true" />
              <CalendlyEmbed />
            </div>
          </Reveal>
        </div>
      </section>
    </PageFrame>
  )
}
