/* ==========================================================================
   OJ LOGISTICS — WEBSITE CONTENT
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit to change the words, phone numbers,
   pay rates and partner details on the website.

   How to edit:
   1. Open this file in any text editor (Notepad, TextEdit, VS Code).
   2. Change the text between the "quote marks". Keep the quote marks.
   3. Keep the comma at the end of each line.
   4. Save, then refresh the page in your browser to check.

   Anything in [SQUARE BRACKETS] is a placeholder that still needs filling in.
   ========================================================================== */

window.SITE = {

  // ------------------------------------------------------------------------
  // CONTACT DETAILS (used all over the site)
  // ------------------------------------------------------------------------
  // EDIT: phone number, written how you want people to see it.
  // The tap-to-call link is created from this automatically.
  phone: "07549 306918",

  // EDIT: email address
  email: "hello@ojlogistics.co.uk",

  // EDIT: WhatsApp number in international format, digits only, no + or spaces.
  whatsappNumber: "447549306918",
  whatsappDisplay: "07549 306918",

  // EDIT: the green WhatsApp button in the bottom corner. The message is
  // typed into WhatsApp for the person, ready to send.
  whatsappFabLabel: "Message us\non WhatsApp",   // \n = new line
  whatsappDriverMessage: "Hi OJ Logistics, I'm interested in applying to be a delivery driver.",

  // EDIT: office address (use \n for a new line)
  address: "First Floor, Swan Buildings\n20 Swan Street\nManchester M4 5JW",
  // used for the "Get directions" link
  mapLink: "https://www.google.com/maps/search/?api=1&query=Swan+Buildings+20+Swan+Street+Manchester+M4+5JW",

  // EDIT: company name used in the footer copyright
  companyName: "OJ Logistics",


  // ------------------------------------------------------------------------
  // HOME: the animated van at the very top of the page
  // ------------------------------------------------------------------------
  scene: {
    eyebrow: "Now recruiting · Manchester & UK",
    line1: "Your parcels delivered",   // shown from the start with the buttons
    line2: "",                            // (optional) orange words before the crossed-out word
    line2Old: "tomorrow",                 // ...this word gets crossed out...
    line2New: "today",                    // ...and this is hand-written in its place
    primaryButton: "Apply to drive",
    secondaryButton: "I need deliveries"
  },


  // ------------------------------------------------------------------------
  // ABOUT US
  // ------------------------------------------------------------------------
  about: {
    heading: "About Us",
    text: "We recruit, train and manage drivers, and support the fleet, so you can focus on growing your business.",
    // EDIT: the four things you handle (shown as a numbered list)
    list: ["Driver recruitment", "Training", "Day-to-day management", "Fleet support"]
  },


  // ------------------------------------------------------------------------
  // OUR PARTNERS
  // Each partner is one card. "pay" is the big number, "payNote" sits under it.
  // "apply" must match one of the driver options in the Apply Now form.
  // ------------------------------------------------------------------------
  partners: {
    heading: "Our Partners",
    text: "Pick what suits you best.",
    items: [
      {
        name: "Amazon",
        area: "Manchester",
        pay: "£128.70",
        payNote: "per day, plus VAT",
        points: [
          "Potential £50 weekly bonus",
          "Drive our vans for the shift",
          "Van, insurance and fuel provided",
          "Minimum 4 days per week"
        ],
        apply: "Amazon Driver"
      },
      {
        name: "DHL",
        area: "Trafford, Manchester",
        pay: "Per stop",
        payNote: "paid for every stop you make",
        points: [
          "Take the van home",
          "Van, insurance and fuel provided"
        ],
        apply: "DHL Driver"
      },
      {
        name: "CX",
        area: "Across the UK",
        pay: "Per mile",
        payNote: "paid for the miles you drive",
        points: [
          "Take the van home",
          "Routes across the UK"
        ],
        apply: "CX Driver"
      }
    ],
    button: "Apply for {name}"            // {name} is replaced with Amazon, DHL or CX
  },


  // ------------------------------------------------------------------------
  // APPLY NOW (two forms: drivers, and businesses / everyone else)
  // The forms are handled by Netlify Forms once the site is deployed on Netlify.
  // Submissions appear in the Netlify dashboard under Forms → "driver-application"
  // and "enquiry", where you can also turn on email notifications.
  // ------------------------------------------------------------------------
  apply: {
    heading: "Apply Now",
    text: "Fill in the form and we'll get back to you. It only takes a couple of minutes.",
    tabDriver: "I want to drive",
    tabOther: "Business & other",

    driverRoles: ["Amazon Driver", "DHL Driver", "CX Driver"],
    licenceOptions: ["Yes", "No", "Other"],
    licenceYears: ["Less than 1 year", "1 to 2 years", "2 to 3 years", "3 years or more"],
    // (Full time / Part time buttons are written in index.html so Netlify can see them)
    driverButton: "Send application",

    enquiryTypes: ["Business deliveries", "Partnership", "Other"],
    enquiryButton: "Send enquiry",

    privacyNote: "We only use your details to reply to you."
  },


  // ------------------------------------------------------------------------
  // CONTACT US
  // ------------------------------------------------------------------------
  contact: {
    heading: "Contact Us",
    text: "Call, message us on WhatsApp, email, or come and see us in Manchester."
  },


  // ------------------------------------------------------------------------
  // FOOTER
  // ------------------------------------------------------------------------
  // EDIT: link to your privacy policy page when you have one
  privacyLink: "#[PRIVACY POLICY LINK]",

  // EDIT: short line under the logo in the footer
  footerText: "Delivery driver jobs on Amazon, DHL and CX routes, from Manchester and across the UK."
};
