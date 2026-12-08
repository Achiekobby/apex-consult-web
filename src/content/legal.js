const draftNotice =
  "Draft for management approval. This is not a signed-off legal policy."

export const legalPages = {
  privacy: {
    path: "/privacy-policy",
    documentTitle: "Privacy Policy | Apex Point Solutions",
    metaDescription:
      "Draft privacy notice for enquiries sent to Apex Point Solutions.",
    title: "Privacy Policy",
    summary: draftNotice,
    sections: [
      {
        heading: "Who this notice is for",
        body: "This draft describes how the public website handles information when a visitor books a meeting. It will be replaced when management approves the company’s privacy notice.",
      },
      {
        heading: "Information the booking asks for",
        body: "The scheduler asks for the name, email address, and any other details required to confirm the meeting. Those details are entered on the Calendly booking page.",
      },
      {
        heading: "Where a booking goes",
        body: "Calendly handles the booking and sends the confirmation. Apex Point receives the meeting through its Calendly account. Booking a time does not by itself create a client contract.",
      },
    ],
  },
  terms: {
    path: "/terms-of-use",
    documentTitle: "Terms of Use | Apex Point Solutions",
    metaDescription:
      "Draft terms of use for the Apex Point Solutions website.",
    title: "Terms of Use",
    summary: draftNotice,
    sections: [
      {
        heading: "About this website",
        body: "This website presents APEX POINT SOLUTIONS, an emerging Ghana-based technology consulting and digital solutions business. Service and solution pages describe proposed offerings unless a page says otherwise.",
      },
      {
        heading: "No client engagement is created here",
        body: "Browsing the site, or booking a meeting, does not create a contract. Scope, fees, and responsibilities are agreed separately.",
      },
      {
        heading: "Accuracy",
        body: "Content is prepared from the company profile and will be updated as services, contact details, and evidence are confirmed. Case studies, certifications, and client names are published only when they are authorised.",
      },
    ],
  },
  cookies: {
    path: "/cookie-policy",
    documentTitle: "Cookie Policy | Apex Point Solutions",
    metaDescription:
      "Draft cookie notice for the Apex Point Solutions website.",
    title: "Cookie Policy",
    summary: draftNotice,
    sections: [
      {
        heading: "Current use",
        body: "This public site does not set analytics or advertising cookies. The meeting scheduler on the contact, quote, and consultation pages is provided by Calendly, which may set its own cookies when that scheduler loads. A browser may still store its own settings, such as a preference you choose later.",
      },
      {
        heading: "If analytics are added",
        body: "Any later analytics tool will be named here, and non-essential cookies will wait for a consent choice. This draft will be updated before that tool is switched on.",
      },
    ],
  },
}

export function getLegalPage(key) {
  return legalPages[key]
}
