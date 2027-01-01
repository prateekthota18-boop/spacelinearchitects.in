/**
 * Single source of truth for all verified Spaceline Architects facts.
 * Do not invent details, statistics, awards, social links, or unconfirmed domains.
 */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  process.env.SITE_URL?.replace(/\/+$/, "") ||
  "https://spacelinearchitects.in";

const WHATSAPP_NUMBER = "919552895005"; // Country code + digits only, no "+". Swap here to test; restore client's number before building.
const WHATSAPP_DEFAULT_MESSAGE =
  "Hello Spaceline Architects, I would like to enquire about your services.";

export const site = {
  name: "Spaceline Architects",
  shortName: "Spaceline",
  established: 2020,
  city: "Pune",
  state: "Maharashtra",
  country: "India",
  tagline: "Architecture · Interiors · Enterprises",

  hero: {
    headline: "Designing Spaces, Defining Futures",
    supportingLine:
      "Residential and commercial architecture and interior design services in Pune—planned for daily use, daylight, and lasting comfort.",
    primaryCta: { label: "Explore Our Work", href: "/architecture" },
    secondaryCta: { label: "Enquire Now", href: "/contact" },
    image: {
      src: "/images/hero-residence-evening",
      alt: "Modern two-storey residential architectural exterior at dusk featuring cantilevered white slabs, warm illuminated wood soffits, dark charcoal facade, vertical timber louvers, and a perforated metal screen",
      widths: [640, 1024, 1600, 1920],
      width: 2000,
      height: 1181,
    },
  },

  founder: {
    name: "Ar. Pranay Ghule",
    role: "Founder & Principal Architect",
    bio: "Pranay Ghule is the Founder and Principal Architect of Spaceline Architects, established in 2020. Driven by a passion for design and innovation, he envisions creating spaces that seamlessly blend aesthetics, functionality, and comfort. His approach focuses on delivering thoughtful architectural and interior design solutions that transform ideas into meaningful spaces.",
  },

  contact: {
    primaryPhone: {
      display: "+91 95528 95005",
      href: "tel:+919552895005",
      raw: "+919552895005",
    },
    whatsapp: {
      number: WHATSAPP_NUMBER,
      display: "+91 95528 95005",
      baseUrl: `https://wa.me/${WHATSAPP_NUMBER}`,
      defaultMessage: WHATSAPP_DEFAULT_MESSAGE,
      href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        WHATSAPP_DEFAULT_MESSAGE
      )}`,
    },
    email: {
      display: "spacelinearchitects05@gmail.com",
      href: "mailto:spacelinearchitects05@gmail.com",
    },
    address: {
      line1: "Office No. 17 & 18, Ganraj Skydale, Road",
      line2: "Next to Delhi Public School, Autadwadi Handewadi",
      line3: "Nyati County, NIBM, Pune, Maharashtra – 411060",
      full: "SPACELINE ARCHITECTS, Office No. 17 & 18, Ganraj Skydale, Road, Next to Delhi Public School, Autadwadi Handewadi, Nyati County, NIBM, Pune, Maharashtra – 411060.",
      // Replace with the verified Spaceline Architects Google Business Profile Maps link once provided.
      mapsDirectionsUrl:
        "https://www.google.com/maps/search/?api=1&query=SPACELINE+ARCHITECTS%2C+Office+No.+17+%26+18%2C+Ganraj+Skydale%2C+Road%2C+Next+to+Delhi+Public+School%2C+Autadwadi+Handewadi%2C+Nyati+County%2C+NIBM%2C+Pune%2C+Maharashtra+411060",
    },
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Architecture", href: "/architecture" },
    { label: "Interiors", href: "/interiors" },
    { label: "Enterprises", href: "/enterprises" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as const,

  services: [
    {
      id: "architecture",
      number: "01",
      title: "Architecture",
      shortDescription:
        "Residential architecture, villas and bungalows, commercial architecture, and architectural planning in Pune.",
      href: "/architecture",
      imageLabel: "Architecture preview image",
      image: {
        src: "/images/projects/modern-home-design",
        alt: "Modern home design with attractive exterior elevation.",
        widths: [640, 1024, 1600, 1920],
        width: 2000,
        height: 1500,
      },
    },
    {
      id: "interiors",
      number: "02",
      title: "Interiors",
      shortDescription:
        "Residential interiors, living rooms, bedrooms, modular kitchens, turnkey interiors, and commercial spaces in Pune.",
      href: "/interiors",
      imageLabel: "Interiors preview image",
      image: {
        src: "/images/projects/living-room-curved-mezzanine-interior",
        alt: "Living room interior with cream tufted sofa, carved white decorative wall niches, and a curved glass mezzanine balcony above.",
        widths: [640, 1024, 1600, 1920],
        width: 2000,
        height: 1333,
      },
    },
    {
      id: "enterprises",
      number: "03",
      title: "Enterprises",
      shortDescription:
        "False ceiling solutions and architectural or interior building materials supplied through Spaceline Enterprises in Pune.",
      href: "/enterprises",
      imageLabel: "Enterprises materials preview image",
      image: {
        src: "/images/products/ceiling-01",
        alt: "Architectural false ceiling with recessed cove lighting, black track profile, and timber baffles",
        widths: [640, 1024, 1152],
        width: 1152,
        height: 864,
      },
    },
  ] as const,

  enquiryServices: [
    "Architecture",
    "Interiors",
    "Enterprises",
    "Other",
  ] as const,

  values: [
    {
      number: "01",
      title: "Aesthetics",
      description:
        "Balanced proportion, calm visual clarity, and enduring restraint across every space.",
    },
    {
      number: "02",
      title: "Functionality",
      description:
        "Layouts shaped around practical circulation, usability, and everyday living.",
    },
    {
      number: "03",
      title: "Comfort",
      description:
        "Spaces conceived to feel composed, welcoming, and grounded in daily use.",
    },
    {
      number: "04",
      title: "Innovation",
      description:
        "Thoughtful problem-solving that turns ideas into meaningful architectural solutions.",
    },
  ] as const,

  process: {
    eyebrow: "How We Work",
    heading: "From First Conversation to Handover",
    caption: "Illustrative project",
    stages: [
      {
        number: "01",
        id: "stage-01",
        title: "Consultation",
        description: "We understand your needs, budget and timeline.",
        image: {
          src: "/images/process/stage-01",
          alt: "Stage 01: Overhead view of hands over a table with a rough graphite sketch of the illustrative house",
          widths: [640, 1024, 1152],
          width: 1152,
          height: 864,
          version: "2",
        },
      },
      {
        number: "02",
        id: "stage-02",
        title: "Site Study",
        description: "We measure and study the site and its surroundings.",
        image: {
          src: "/images/process/stage-02",
          alt: "Stage 02: Empty plot inside perimeter walls with corner stakes, string lines, measuring tape, and a survey level on a tripod",
          widths: [640, 1024, 1152],
          width: 1152,
          height: 864,
          version: "2",
        },
      },
      {
        number: "03",
        id: "stage-03",
        title: "Concept Design",
        description: "We explore layouts and the design direction.",
        image: {
          src: "/images/process/stage-03",
          alt: "Stage 03: Matte white scale massing model of the illustrative house on a wooden table",
          widths: [640, 1024, 1152],
          width: 1152,
          height: 864,
          version: "2",
        },
      },
      {
        number: "04",
        id: "stage-04",
        title: "Design Development",
        description: "We refine plans, materials and 3D views.",
        image: {
          src: "/images/process/stage-04",
          alt: "Stage 04: Printed 3D view of the illustrative house beside travertine stone, natural oak, and matte black metal samples",
          widths: [640, 1024, 1152],
          width: 1152,
          height: 864,
          version: "2",
        },
      },
      {
        number: "05",
        id: "stage-05",
        title: "Drawings and Approvals",
        description:
          "We prepare detailed drawings for approval and construction.",
        image: {
          src: "/images/process/stage-05",
          alt: "Stage 05: Flat printed elevation and floor plan sheets with dimension lines alongside a drafting pen and steel ruler",
          widths: [640, 1024, 1152],
          width: 1152,
          height: 864,
          version: "2",
        },
      },
      {
        number: "06",
        id: "stage-06",
        title: "Execution and Handover",
        description: "We coordinate the work on site through to completion.",
        image: {
          src: "/images/process/stage-06",
          alt: "Stage 06: Finished contemporary house photographed at dusk with warm interior lights on and the front door open",
          widths: [640, 1024, 1152],
          width: 1152,
          height: 864,
          version: "2",
        },
      },
    ],
  } as const,

  logos: {
    charcoal: "/brand/spaceline-logo-charcoal.png",
    charcoalSm: "/brand/spaceline-logo-charcoal-sm.webp",
    white: "/brand/spaceline-logo-white.png",
    whiteSm: "/brand/spaceline-logo-white-sm.webp",
    whiteMd: "/brand/spaceline-logo-white-md.webp",
    beige: "/brand/spaceline-logo-beige.png",
    favicon: "/brand/spaceline-favicon-512.png",
    blueprint: "/brand/spaceline-blueprint-linework.webp",
  },

  studioPhotos: {
    eyebrow: "Pune Office",
    heading: "Inside Our Studio",
    description:
      "A space where ideas take shape, creativity meets technical expertise, and thoughtful design becomes reality.",
    items: [
      {
        id: "dsc6977",
        caption: "Office signage and inauguration",
        image: {
          src: "/images/studio/spaceline-office-signage-inauguration-dsc6977",
          alt: "Spaceline Architects office exterior signage and inauguration celebration at the Pune studio",
          widths: [640, 1024, 1600, 1920],
          width: 2000,
          height: 1333,
        },
      },
      {
        id: "dsc6333",
        caption: "Studio cabin and workspace",
        image: {
          src: "/images/studio/spaceline-studio-cabin-overview-dsc6333",
          alt: "Wide view of the Spaceline Architects office cabin with a marble desk, seating, display screen, and illuminated wall niches",
          widths: [640, 1024, 1600, 1920],
          width: 2000,
          height: 1333,
        },
      },
      {
        id: "dsc6306",
        caption: "Workspace with illuminated display niches",
        image: {
          src: "/images/studio/spaceline-studio-workspace-niches-dsc6306",
          alt: "Spaceline Architects workspace wall featuring warm illuminated display niches and cabinetry",
          widths: [640, 1024, 1600, 1920],
          width: 2000,
          height: 1333,
        },
      },
      {
        id: "dsc6326",
        caption: "Waiting area and studio brand wall",
        image: {
          src: "/images/studio/spaceline-studio-waiting-area-dsc6326",
          alt: "Spaceline Architects studio waiting area with seating, a building scale model, and the studio wall logo",
          widths: [640, 1024, 1600, 1920],
          width: 2000,
          height: 1333,
        },
      },
    ],
  } as const,

  /**
   * Studio Highlights / By the Numbers — verified client figures.
   */
  highlights: [
    { value: "9+", label: "Years of Experience" },
    { value: "100+", label: "Projects Completed" },
    { value: "70+", label: "Happy Customers" },
  ] as const,

  seo: {
    defaultTitle: "Architects & Interior Designers in Pune | Spaceline Architects",
    defaultDescription:
      "Spaceline Architects is an architecture and interior design studio in Pune, Maharashtra, established in 2020. Residential, commercial, and false ceiling solutions.",
  },
} as const;

export type EnquiryService = (typeof site.enquiryServices)[number];
