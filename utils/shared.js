// Convert Base64 to File
export const base64ToFile = (base64String, fileName) => {
  const arr = base64String.split(",");
  const mime = arr[0].match(/:(.*?);/)[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new File([u8arr], fileName, { type: mime });
};

// Trasnform event data for API
export const transformEventData = (data) => {
  return {
    title: data.title || "Untitled Event",
    description: data.description || "No description provided.",
    category: data.category || "general",
    eventStartDate: data.eventDates.startDate
      ? new Date(data.eventDates.startDate).toISOString()
      : null,
    eventEndDate: data.eventDates.endDate
      ? new Date(data.eventDates.endDate).toISOString()
      : null,
    isOffline: data.isOffline ?? true,
    contactPhone: data.contactPhone || "",
    contactEmail: data.contactEmail || "",
    hashtags: Array.isArray(data.hashtags)
      ? [
          ...new Set(
            data.hashtags.map((tag) =>
              tag.toLowerCase().replace(/^#/, "").trim()
            )
          ),
        ]
      : typeof data.hashtags === "string"
      ? [
          ...new Set(
            data.hashtags
              .split(",")
              .map((tag) => tag.toLowerCase().replace(/^#/, "").trim())
          ),
        ]
      : [],
    isPaid: data.isPaid ?? false,
    totalTickets: data.totalTickets || 0,
    minTicketsPerBooking: data.minTicketsPerBooking || 1,
    maxTicketsPerBooking: data.maxTicketsPerBooking || 10,
    saleStartDatetime: data?.salesDatetime?.saleStartDatetime
      ? new Date(data?.salesDatetime?.saleStartDatetime).toISOString()
      : null,
    saleEndDatetime: data?.salesDatetime?.saleEndDatetime
      ? new Date(data.salesDatetime.saleEndDatetime).toISOString()
      : null,
    ticketInfo: data.ticketInfo ? JSON.stringify(data.ticketInfo) : "[]",
    eventVenue: data.eventVenue,
    mapLocation: data?.mapLocation
      ? data?.mapLocation
      : `https://maps.google.com?q=${encodeURIComponent(
          data.eventVenue?.name
        )}`,
    city: data.city || "",
    itemsToCarry: Array.isArray(data.itemsToCarry)
      ? data.itemsToCarry
      : typeof data.itemsToCarry === "string"
      ? data.itemsToCarry.split(",").map((item) => item.trim())
      : [],
    arrangementDetails: Array.isArray(data.arrangementDetails)
      ? data.arrangementDetails
      : typeof data.arrangementDetails === "string"
      ? data.arrangementDetails.split(",").map((detail) => detail.trim())
      : [],
    utilities: Array.isArray(data.utilities)
      ? data.utilities
      : typeof data.utilities === "string"
      ? data.utilities.split(",").map((utility) => utility.trim())
      : [],
  };
};

let usedColors = [];

export const getRandomColorClass = () => {
  const colors = [
    "text-red-500",
    "text-blue-500",
    "text-green-500",
    "text-yellow-500",
    "text-purple-500",
    "text-pink-500",
    "text-indigo-500",
    "text-teal-500",
    "text-orange-500",
    "text-gray-500",
    "text-lime-500",
    "text-cyan-500",
  ];

  if (usedColors.length === colors.length) {
    usedColors = [];
  }

  let randomColor;
  do {
    const randomIndex = Math.floor(Math.random() * colors.length);
    randomColor = colors[randomIndex];
  } while (usedColors.includes(randomColor));

  usedColors.push(randomColor);

  return randomColor;
};

export const Termscontent = {
  "Terms of service": (
    <p>
      Acceptance of terms The EventDTL website and mobile application
      (collectively referred to as the "Platform") is an internet-based event
      management and ticketing platform operated by EventDTL Pvt Ltd
      ("EventDTL"), a company incorporated under the laws of India, with its
      registered office at [Insert Address Here]. Through the Platform, EventDTL
      provides users ("Users") with event-related information, pricing,
      availability, and reservations for tickets for various events such as
      concerts, plays, sports events, workshops, and other activities across
      cities and rural areas throughout India ("Service"). This Service may be
      availed by the User, their family members, and friends. This User
      Agreement ("Agreement") sets out the terms and conditions on which
      EventDTL shall provide the Services to the User through the Platform. By
      accessing or using our Platform, you agree to be bound by these terms. If
      you disagree with any part of the terms, you may not access the Platform.
      Use of the Platform Eligibility: You must be at least 18 years old to use
      this Platform. By using this Platform, you represent and warrant that you
      are of legal age to form a binding contract with EventDTL. Registration:
      Some areas of the Platform may require you to register or create an
      account. You agree to provide accurate, current, and complete information
      during the registration process and to update such information to keep it
      accurate, current, and complete. User Responsibilities: You are
      responsible for maintaining the confidentiality of your account and
      password and for restricting access to your account. You agree to accept
      responsibility for all activities that occur under your account or
      password. Services Event Information: EventDTL strives to provide accurate
      and up-to-date information about events, but we do not guarantee the
      accuracy, completeness, or reliability of any event information on our
      Platform. Ticket Purchases: When you purchase tickets through our
      Platform, you agree to pay the ticket price and any associated fees. All
      ticket sales are final and nonrefundable unless otherwise stated or
      required by law. Cancellations and Refunds: In the event of cancellation
      by the event organizer, EventDTL will process refunds according to the
      organizer's policy. EventDTL is not responsible for any additional
      expenses incurred due to event cancellations. User Conduct Users agree not
      to Use the Platform for any unlawful purpose or in violation of any
      applicable laws Attempt to gain unauthorized access to any portion of the
      Platform Interfere with or disrupt the operation of the Platform
      Impersonate any person or entity or misrepresent their affiliation with
      any person or entity Use the Platform to transmit any viruses, malware, or
      other malicious code Intellectual Property All content on the Platform,
      including but not limited to text, graphics, logos, images, and software,
      is the property of EventDTL or its content suppliers and is protected by
      copyright and other intellectual property laws. Limitation of Liability
      EventDTL shall not be liable for any indirect, incidental, special,
      consequential, or punitive damages, including without limitation, loss of
      profits, data, use, goodwill, or other intangible losses, resulting from
      your access to or use of or inability to access or use the Platform.
      Ticket Purchases Pricing: All ticket prices are listed in Indian Rupees
      (INR) and are inclusive of GST unless otherwise stated. Additional service
      fees may apply. Payment Methods: EventDTL accepts payments through various
      methods including but not limited to credit cards, debit cards, net
      banking, and digital wallets. The available payment options will be
      displayed at checkout. Booking Confirmation: A booking is only confirmed
      when you receive a confirmation email or SMS from EventDTL with your
      booking details and ticket information. Fees Service Fees: EventDTL
      charges a service fee for each ticket purchased. This fee covers the cost
      of providing and maintaining our ticketing platform. Payment Processing
      Fees: Additional fees may be charged by payment processors, which will be
      clearly displayed before you complete your purchase. Delivery Fees: If
      applicable, fees for ticket delivery or printing will be specified during
      the checkout process. Refunds and Cancellations Ticket Refunds: All ticket
      sales are final and non-refundable unless an event is cancelled or
      rescheduled. Event Cancellation: In case of event cancellation, the face
      value of the ticket will be refunded. Service fees and other charges may
      or may not be refundable, depending on the circumstances. Event
      Rescheduling: If an event is rescheduled, tickets will typically be valid
      for the new date. If you cannot attend the rescheduled date, refund
      policies will be determined on a case-by-case basis. Refund Processing:
      Refunds, when applicable, will be processed to the original payment method
      used for the purchase. Processing times may vary depending on the payment
      method and financial institutions involved. Price Changes and Errors
      EventDTL reserves the right to change ticket prices and fees at any time.
      However, tickets already purchased at a certain price will be honored. In
      case of a pricing error, EventDTL reserves the right to cancel and refund
      the order. Resale Policy Tickets purchased on EventDTL are for personal
      use only and may not be resold or transferred for commercial gain.
      EventDTL reserves the right to cancel tickets that have been resold in
      violation of this policy.
    </p>
  ),
  "Terms and Conditions list of cards": (
    <p>
      Terms and Conditions list of cards accepted Debit cards Andhra Bank Visa
      Debit Card Axis Bank Mastercard Debit Card Axis Bank Visa Debit Card
      Barclays Bank Visa Debit Card Bank of India Mastercard Debit Card Canara
      Bank Mastercard Debit Card Canara Bank Visa Debit Card Central Bank of
      India Mastercard Debit Card Citibank Maestro Debit Card Citibank
      Mastercard Debit Card City Union Bank Visa Debit Card Corporation Bank
      Mastercard Debit Card Corporation Bank Visa Debit Card Deutsche Bank Visa
      Debit Card Dhanlaxmi Bank Visa Debit Card GE Money Financial Services
      Debit Card HDFC Bank Mastercard Debit Card HDFC Bank Visa Debit Card ICICI
      Bank Mastercard Debit Card The Union Bank of India Mastercard Debit Card
      Other Visa debit Cards Credit cards Visa Master Card American Express
    </p>
  ),
  "Notice & Take down policy": (
    <p>
      THIS DOCUMENT DETAILS THE PROCEDURES FOR ADDRESSING CLAIMS OF COPYRIGHT OR
      OTHER LEGAL INFRINGEMENTS ON EVENTDTL.COM. BY UTILIZING THE SERVICES OF
      EVENTDTL, YOU ACKNOWLEDGE AND AGREE TO THE POLICIES SET FORTH HEREIN
      COPYRIGHT VIOLATION REPORTING Any representative or holder of copyright
      who believes that their work has been illicitly uploaded or shared on
      EventDTL.com should notify us promptly to initiate a review for potential
      copyright infringement. PROCEDURE FOR FILING COPYRIGHT INFRINGEMENT CLAIMS
      EventDTL encourages rightsholders to report copies of their intellectual
      property being used without permission by providing a thorough written
      notice. Such notification may be delivered via EventDTL's recommended
      online interface or directly through official communication channels. A
      claim must include: (a) Contact Details: The claimant must supply
      information to enable communication directly with EventDTL, to facilitate
      follow-ups if necessary. (b) Work Identification: A clear and
      comprehensive identification of the content in dispute is a requirement.
      This should be coupled with specific URLs or other unique identifiers for
      EventDTL to locate the material in question. (c) Required Assertions: The
      notice should include a statement from the claimant affirming a belief
      that the use of the content in question is without authorization and
      constitutes an infringement of rights, attested to be accurate to the best
      of the claimant's knowledge. (d) Signing Off: A valid signature, whether
      electronic or physical, of the claimant must accompany the bottom of the
      notice to validate the claim. REMOVAL OF CONTENT ALLEGED TO INFRINGE
      COPYRIGHT Subsequent to a legitimate complaint and in adherence to the
      process outlined above, EventDTL may restrict access to content alleged to
      be infringing and maintain this status for a specified duration or until a
      legal authority directs otherwise, whichever occurs sooner REPORTING
      CONTENT THAT DOES NOT CONFORM TO ACCEPTED STANDARDS Users may file formal
      complaints concerning content they find offensive or inappropriate by
      following EventDTL’s specified review process communicated via EventDTL’s
      preferred submission mediums. The complaint should contain: (a)
      Identifying Information: The individual submitting the complaint needs to
      provide contact details for potential follow-up. (b) Description of Issue:
      A detailed account of the content in contention should be supplied,
      together with precise locations (URLs or equivalent references) where the
      said content can be found. (c) Required Affirmation: A declaration by the
      complainant supporting their allegation must state their good-faith belief
      that the challenged content is either illegal or violates EventDTL's terms
      or policies, to the best of their knowledge. EventDTL reserves the right,
      at its sole discretion, to remove or disable access to content deemed to
      be in violation of these guidelines or any laws LIMITATION OF LIABILITY
      FOR EVENTDTL EventDTL operates as an intermediary platform and is not
      responsible for third-party content that is shared or posted by its users,
      in accordance with applicable laws and statutes related to intermediary
      liability Community guidelines At EventDTL, we pride ourselves on
      fostering a vibrant community where millions can explore a myriad of live
      events from around the world. We take our platform's integrity to heart
      and have crafted the EventDTL Community Guidelines to define the
      boundaries of acceptable use within our marketplace and when engaging with
      our services. Additionally, certain functionalities of our platform come
      with their own set of rules, so we urge you to peruse our Advertisement
      Content Policy and Feedback & Reviews Policy for specific expectations
      regarding those features. Incorporated within the broader EventDTL Terms
      of Service, these Community Guidelines are an integral part of the legal
      framework that governs your use of EventDTL's platform. Definitions for
      capitalized terms not explicitly defined in these guidelines, such as
      'Host', ‘Participant’, and ‘Services’, align directly with their
      respective definitions as found in the EventDTL Terms of Service. We
      reserve the right to remove or limit access to any material that we
      determine breaches our Community Guidelines or infringes upon the Terms of
      Service. For a deeper understanding of the legal nuances of our services,
      we encourage you to review the EventDTL Legal Terms. Violating Content
      Animal abuse: At EventDTL, we stand firmly against any form of animal
      mistreatment and our policies reflect this commitment. Our prohibitions on
      animal abuse encompass but are not limited to the following actions
      Unlawful poaching or hunting activities that contravene local, national,
      or international regulations. Inflicting harm, mutilating, torturing,
      injuring, or slaughtering animals in a manner that deviates from accepted
      societal standards such as culinary preparation or legally sanctioned
      hunting. Illegal trafficking, trading, or commercial exploitation of
      protected wildlife species and the unauthorized sale of their byproducts.
      Any act of sexual misconduct involving animals, including acts of
      bestiality. EventDTL will not tolerate these or similar behaviors on our
      platform, and we commit to upholding the ethical treatment of animals in
      all experiences featured on our service. Bullying At EventDTL, our
      commitment to fostering a respectful and safe environment includes a
      strict stance against all forms of bullying and harassment. The actions we
      consider to be in violation of this policy include, but are not limited
      to: Cyberbullying, public shaming, manipulating, doxxing, or any abusive
      or menacing behavior towards individuals, including actions that belittle,
      insult, or convey scorn or disdain for someone's physical attributes,
      intelligence, or character. Threats of violence, statements indicating
      intentions of harm, or advocating for violence against any individuals or
      groups. Content that supports, promotes, or gives guidance on
      self-destructive behavior, including self-injury, suicide, or eating
      disorders. Behaviors and content that involve harassment, stalking, or any
      other forms of abuse directed at a person. EventDTL takes these issues
      seriously and will take appropriate action to ensure our platform remains
      a space where all users feel safe and valued.
    </p>
  ),
};

export const Privacycontent = {
  "Privacy Policy Overview": (
    <p>
      At EventDTL, your privacy is of utmost importance to us. We understand the
      need to protect your personal information (such as your name, address,
      financial information, and telephone number) that you share with us. This
      privacy policy outlines how we collect, use, and safeguard your personal
      information. 1. Information Collection You can visit EventDTL without
      revealing any personal information. We may track the domains from which
      users visit our site and analyze this data for trends and statistics, but
      individual users remain anonymous. However, we may collect your personal
      data when you Register an account. Make a transaction. Contact us for
      support. Interact with our website or services. We may also automatically
      collect certain computer data, such as your IP address, browser type, and
      access times. This data helps us improve our services and enhance your
      experience. 2. Use of Personal Data The personal data we collect may be
      used for: Facilitating your transactions and providing our services.
      Sending marketing and promotional materials (you can unsubscribe at any
      time). Sharing with third-party service providers (e.g., payment
      processors, delivery organizations, fraud prevention agencies). Enhancing
      your experience with personalized content and advertisements 3. Data
      Sharing We may share your personal data with: Event organizers, venues,
      and entertainment providers to facilitate your bookings. Advertising
      networks and social media platforms for targeted advertising. Third-party
      service providers who assist us in providing our services. We are not
      responsible for the privacy practices of third-party websites linked to
      our site. We encourage you to review their privacy policies before
      providing your personal information. 4. Data Security We take reasonable
      security measures, including physical, administrative, technical, and
      electronic safeguards, to protect your personal data from unauthorized
      access, misuse, or alteration. However, no security system is
      impenetrable, and we cannot guarantee the absolute security of your data.
      5. Your Rights You may update your personal data or object to our use of
      your data by contacting us at [Contact Email]. We will make reasonable
      efforts to accommodate your request. 6. Cookies Our website uses cookies
      to enhance your experience by remembering your preferences. You can set
      your browser to notify you when a cookie is sent, allowing you to accept
      or decline it. However, refusing cookies may limit your access to certain
      features of our website. 7. Changes to This Policy We may update this
      privacy policy from time to time. Changes will be posted on this page with
      a new effective date. We encourage you to review this policy regularly to
      stay informed about how we protect your information. 8. Contact Us If you
      have any questions or concerns about this privacy policy or wish to
      exercise your privacy rights, please contact our Customer Experience
      Grievance Officer: Email: [Insert Email] Mailing Address: [Insert Office
      Address] For further assistance, you can reach our customer support team
      24/7 via our support page or by calling [Insert Phone Number].
    </p>
  ),
  "Cookie Policy": (
    <p>
      Cookie statements What are cookies? Cookies are small text files that
      websites place on your device (computer, smartphone, or tablet) when you
      visit them. They serve various purposes: 1. Remembering your preferences
      2. Keeping you logged in 3. Tracking your browsing behavior 4.
      Personalizing your experience There are two main types of cookies: 1.
      First-party cookies: Set by the website you're visiting (in this case,
      EventDTL) 2. Third-party cookies: Set by other domains (often for
      advertising or analytics) Now, adapting this for EventDTL's perception:
      Now, adapting this for EventDTL's perception: EventDTL uses cookies to
      enhance your experience on our platform. When you visit our website, we
      may place small data files called cookies on your device. These cookies
      help us: 1. Remember your login information 2. Customize your event
      browsing experience 3. Analyze how you use our platform to improve our
      services We use both first-party cookies (set by EventDTL) and carefully
      selected third-party cookies. First-party cookies are essential for our
      website's functionality. Third-party cookies enable features like targeted
      advertising and advanced analytics, helping us provide a better service.
      Web beacons, also known as tracking pixels or clear GIFs, may be used
      alongside cookies. These tiny graphics files contain unique identifiers
      that allow us to recognize when you've visited our platform or taken
      specific actions. At EventDTL, we prioritize your privacy. We use cookies
      and similar technologies to improve your experience, but we also respect
      your right to control your data. You can manage your cookie preferences
      through your browser settings or our cookie management tool. By
      understanding and using cookies responsibly, EventDTL aims to provide you
      with a seamless, personalized event planning and attendance experience
      while maintaining transparency about data practices. Why do we use
      cookies? EventDTL uses both first-party and third-party cookies for
      various purposes to enhance your experience on our platform. We believe in
      transparency and want you to understand how and why we use these
      technologies: 1. Essential or Strictly Necessary Cookies: Some cookies are
      crucial for the proper functioning of our online platform. These are
      typically first-party cookies that enable basic features like maintaining
      your login session or remembering items in your shopping cart when
      purchasing event tickets. 2. Functional and Performance Cookies: We use
      cookies to better understand how you interact with our platform. This
      helps us continuously improve our services and tailor your experience.
      These cookies allow us to: Remember your preferences (like language
      settings or event categories you're interested in) Analyze how you use our
      site (such as which pages you visit most often) Enhance the overall user
      experience on EventDTL 3. Advertising and Targeting Cookies: Third-party
      cookies are used on our platform for advertising and analytics purposes.
      These help us: Display more relevant event recommendations based on your
      interests Measure the effectiveness of our marketing campaigns Provide
      personalized content that aligns with your event preferences 4. Event
      Organizer Cookies: At EventDTL, we empower event organizers to learn more
      about their potential attendees. Organizers can use cookies on our
      platform to: Understand the interests of users viewing their event pages
      Tailor their event marketing strategies based on user behavior Improve
      their event offerings to better match attendee preferences We want to
      assure you that we take your privacy seriously. While these cookies help
      us provide a better service, we also respect your right to control your
      data. You can manage your cookie preferences through your browser settings
      or through our dedicated cookie management tool on the EventDTL platform.
      By using cookies responsibly, EventDTL aims to create a more personalized
      and efficient event discovery and management experience for both attendees
      and organizers. We're committed to balancing enhanced functionality with
      respect for user privacy, ensuring compliance with relevant data
      protection regulations. If you have any questions about our cookie
      practices or would like more detailed information, please don't hesitate
      to contact our privacy team or refer to our comprehensive Cookie Policy.
      Types of cookies we use 1. Session Cookies: Temporary cookies that exist
      only for the duration of your browsing session Deleted when you close your
      browser Used to maintain state during a single visit (e.g., keeping items
      in a shopping cart) 2. Persistent Cookies: Remain on your device for a set
      period or until manually deleted Used to remember preferences or login
      information across multiple visits Can last from a few days to several
      years, depending on their purpose 3. First-Party Cookies: Set by the
      website you're directly visiting Used to improve user experience on that
      specific site Example: Remembering language preferences or login status 4.
      Third-Party Cookies: Set by domains other than the one you're visiting
      Often used for cross-site tracking, advertising, and analytics Example:
      Social media sharing buttons or ad network trackers 5. Strictly Necessary
      Cookies: Essential for the website to function properly Usually
      first-party and session cookies Example: Maintaining secure logins or
      remembering items in a shopping cart 6. Preference Cookies: Remember
      choices you've made to improve your experience Can be first-party or
      third-party, session or persistent Example: Saving your preferred layout
      or theme on a website 7. Statistics/Analytics Cookies: Collect anonymous
      data about how visitors use a website Help website owners understand and
      improve their sites Often set by third-party analytics services like
      Google Analytics 8. Marketing Cookies: Track users across websites to
      display personalized ads Usually third-party and persistent Example:
      Retargeting ads that show products you've previously viewed 9. Secure
      Cookies: Transmitted only over encrypted connections (HTTPS) Help prevent
      man-in-the-middle attacks Often used for secure login information
      10.HttpOnly Cookies: Cannot be accessed by client-side scripts like
      JavaScript Helps prevent cross-site scripting (XSS) attacks 11.SameSite
      Cookies: Control how cookies are sent with requests from external sites
      Help prevent cross-site request forgery (CSRF) attacks 12.Zombie Cookies:
      Automatically recreate themselves after being deleted Often used for
      tracking but can be considered invasive In the context of EventDTL, the
      platform likely uses a combination of these cookie types to provide a
      seamless and personalized experience. For example: Session cookies to keep
      users logged in during their visit Persistent cookies to remember user
      preferences Analytics cookies to understand how people use the platform
      Marketing cookies to show relevant event recommendations It's important
      for EventDTL to be transparent about their use of cookies and provide
      users with options to manage their cookie preferences, ensuring compliance
      with data protection regulations like GDPR or CCPA.
    </p>
  ),
};
