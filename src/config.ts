import type {
  NavBarLink,
  SocialLink,
  Identity,
  AboutPageContent,
  ServicesPageContent,
  ContactPageContent,
  NofoPageContent,
  BlogPageContent,
  HomePageContent,
} from "./types/config";

export const identity: Identity = {
  name: "Public Impact Partners LLC",
  logo: "/logo-color.webp",
  email: "chelsey@publicimpactpartners.com",
};

export const navBarLinks: NavBarLink[] = [
  {
    title: "Home",
    url: "/",
  },
  {
    title: "About Us",
    url: "/about",
  },
  {
    title: "Services",
    url: "/services",
  },
  {
    title: "CoC NOFO Resources",
    url: "/nofo",
  },
  {
    title: "Contact",
    url: "/contact",
  },
];

export const socialLinks: SocialLink[] = [
  {
    title: "Email",
    url: "mailto:chelsey@publicimpactpartners.com",
    icon: "mdi:email",
  },
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/chelsey-mandell",
    icon: "mdi:linkedin",
    external: true,
  },
];

// Home (/)
export const homePageContent: HomePageContent = {
  seo: {
    title: "Public Impact Partners",
    description:
      "Home page.",
    image: identity.logo,
  },
  title: "Public Impact Partners",
  role: "Strategic Consulting for Mission-Driven Organizations",
  description: `
  Public Impact Partners provides trusted guidance and practical tools to help mission-driven organizations turn priorities into progress. We support nonprofits, local governments, states, Continuums of Care, and other community-focused groups.`,
  features: [
    {
      title: "Specialized Services",
      description: `Whether you are managing complex initiatives, launching a program, pursuing new funding, or communicating your mission, our customizable services are here to help.`,
      image: {
        url: "/Image 1 - Laptop.svg",
        alt: "",
      },
      button: {
        title: "Explore Our Services",
        url: "/services",
      },
    },
    {
      title: "Trusted Partners",
      description: `We partner with organizations at every stage of growth. No matter the size or complexity of the work, we are committed to helping you succeed.`,
      image: {
        url: "/Image 2 - Grow.svg",
        alt: "",
      },
      button: {
        title: "Learn About Us",
        url: "/about",
      },
    },
  ],

};

// About (/about)
export const aboutPageContent: AboutPageContent = {
  seo: {
    title: "About | Public Impact Partners",
    description:
      `Public Impact Partners.`,
    image: identity.logo,
  },
  subtitle: "Mission-Driven Consulting",
  sections: [
    {
      paragraphs: [
        `Public Impact Partners helps mission-driven organizations strengthen programs, build organizational capacity,  and achieve sustainable results. We partner with nonprofits, local and state governments, Continuums of Care, and other community-focused organizations to solve challenges.`,
        `As a boutique consulting firm, we believe consulting should make your work easier—not more complicated. We tailor our approach to your goals and capacity, delivering support that fits your organization. Whether you need strategic guidance or hands-on project leadership, we work alongside your team to develop effective solutions and keep your work moving forward.`,
        `We focus on program development, project management, operational improvements, funding strategy, and organizational capacity building. We specialize in homelessness and housing programs, with expertise in the funding, partnerships, and systems that shape homelessness response systems.`
      ],
    },
    {
      heading: "Leadership",
      subheading: "Chelsey Mandell, Managing Director",
      paragraphs: [
        'Chelsey (she/her/hers) founded Public Impact Partners to help mission-driven organizations achieve their goals. Drawing on experience across nonprofits, state and federal government, and community coalitions, she helps teams balance day-to-day demands with long-term strategy.',
        'Before launching Public Impact Partners, Chelsey spent more than a decade implementing homelessness and housing initiatives. Her background spans a wide range of work – from delivering street outreach and shelter services to directing fundraising, communications, and cross-sector partnerships. Along the way, she served as Director of Development for a grassroots nonprofit, where she secured the agency’s first housing vouchers, grew philanthropic and government funding nearly ninefold, and helped scale the organization into a regional leader. She also oversaw nearly $40 million in federal and state funding for the State of Colorado, building resources showcased by the U.S. Department of Housing and Urban Development (HUD) in national presentations and peer learning spaces. Today, she brings her perspective as both a provider and a funder to her clients.',
        'Chelsey holds a Master of Public Administration with a concentration in Social Policy from the University of Washington in Seattle, where she completed a competitive graduate program with HUD’s Community Planning and Development Office. She has served on multiple Continuum of Care governing boards, including her current role with the Southeastern Virginia Homeless Coalition. Chelsey is based in Anchorage, Alaska.',
      ],
      image: {
        url: "/headshot_cropped.jpeg",
        alt: "Chelsey Mandell, founder of Public Impact Partners",
      },
    },
  ],
};

// Services (/services)
export const servicesPageContent: ServicesPageContent = {
  seo: {
    title: "Services | Public Impact Partners",
    description:
      "Strategic consulting services for nonprofits, local governments, and Continuums of Care.",
    image: identity.logo,
  },
  subtitle: "What We Offer",
  description: `Mission-driven organizations are constantly balancing immediate priorities with long-term goals. We bring structure and momentum to that work. We partner with our clients to plan, manage, and strengthen complex initiatives across homelessness and housing, as well as broader nonprofit and public sector efforts. Whether you need support for a specific project or an ongoing consulting partner, we are here to help.`,
  services: [
    {
      heading: "Fractional Staffing and Operational Support",
      description: `Sometimes organizations need an experienced professional who can step in and keep the work moving—but they do not need another full-time employee. We serve as a trusted extension of your team, taking ownership of ongoing responsibilities or key initiatives so your staff can focus on other strategic priorities. Sample services include:`,
      items: [
        "Project management, from scope of work development through close-out",
        "Consultant and contractor oversight",
        "Monitoring planning and implementation support",
        "Group facilitation",
        "Monthly, quarterly, and annual reporting activities",
        "Operational leadership or support for special initiatives",
      ],
    },
    {
      heading: "Grant Preparation, Writing, and Management",
      description: `Finding and managing grants is a core part of mission-driven work, but can be time-consuming. We make the process more manageable by supporting the full grant lifecycle, from identifying opportunities and developing proposals to managing the award. Sample services include:`,
      items: [
        "Grant readiness and pre-award planning",
        "Funding opportunity research",
        "Proposal development",
        "Grant writing, editing, and template development",
        "Post-award grant management and compliance support",
        "Reporting and performance tracking",
      ],
    },
    {
      heading: "Program Design and Development",
      description: `Developing or expanding programs requires thoughtful planning and execution. We help organizations design effective approaches and prepare for implementation. Sample services include:`,
      items: [
        "Research and best practice reviews",
        "Program design",
        "Staffing plans",
        "Implementation planning",
        "Funding strategy",
        "Policies and procedures development",
      ],
    },
    {
      heading: "Capacity Building",
      description: `When staff have the knowledge, tools, and support they need, they spend less time responding to preventable challenges and more time focused on their mission. We deliver training, technical assistance, and organizational support tailored to your needs. Sample services include:`,
      items: [
        "Staff, leadership, and board onboarding",
        "Volunteer training plans",
        "Written guides and toolkit development",
      ],
    },
    {
      heading: "Homelessness Response System Consulting",
      description: `Partnerships, programs, community conditions, funding structures, and operational realities shape homelessness response systems. We help organizations strengthen their homelessness efforts through knowledge-building, planning, and implementation support. Sample services include:`,
      items: [
        "Program design",
        "Training on best practices and program models",
        "Technical assistance, including written product development",
        "Policies, procedures, and written standards development",
        "Program messaging and communications",
        "Funding strategy",
      ],
    },
    {
      heading:
        "Federal Funding: U.S. Department of Housing and Urban Development (HUD) Program Implementation",
      description: `Federal funding creates real opportunities. It also brings complex requirements. We help applicants, recipients, subrecipients, and Continuums of Care strengthen compliance, improve program implementation, and build effective systems for HUD-funded programs. We specialize in Emergency Solutions Grants (ESG) and Continuum of Care (CoC) programs. Sample services include:`,
      items: [
        "ESG and CoC planning and implementation",
        "End-to-end Notice of Funding Opportunity (NOFO) support for CoCs",
        "Federal grant management training and technical assistance",
        "Internal compliance reviews",
        "Policies, procedures, and written standards development",
        "Risk management and monitoring activities",
        "Internal process improvements",
      ],
    },
    {
      heading: "Customized Consulting and Special Projects",
      description: `Our team brings experience across a wide range of additional work, from developing budgeting tools for childcare providers to planning special events. Whether you have a specific project in mind or a challenge you need help solving, we're here to support you.`,
    },
  ],
  button: {
    title: "Contact Us",
    url: "/contact",
  },
};

// Contact (/contact)
export const contactPageContent: ContactPageContent = {
  seo: {
    title: "Contact | Public Impact Partners",
    description:
      "Get in touch with Public Impact Partners about your organization's work.",
    image: identity.logo,
  },
  subtitle: "Contact",
  description: `Let's connect! Reach out to us using the contact form below.`,
  recipient: identity.email,
  sender: "Public Impact Partners <website@publicimpactpartners.com>",
  submitLabel: "Send Message",
  successMessage:
    "Thank you for reaching out. Your message has been sent and we will be in touch soon.",
  errorMessage:
    "Something went wrong sending your message. Please try again, or email us directly at {identity.email}.",
};

// CoC NOFO Resources (/nofo)
export const nofoPageContent: NofoPageContent = {
  seo: {
    title: "CoC NOFO Resources | Public Impact Partners",
    description:
      "Resources to help Continuums of Care and applicants navigate the HUD CoC Notice of Funding Opportunity process.",
    image: identity.logo,
  },
  subtitle: "FY2026 Continuum of Care (CoC) Notice of Funding Opportunity (NOFO) Resources",
  sections: [
    {
      heading: "FY2026 CoC NOFO e-snaps Tips for Project Applications",
      url: "https://drive.google.com/file/d/12MiyqiJ4eVMdDpLZgD9PyL92BwKWqOxs/view?usp=drive_link",
      external: true,
      text: `This four-page PDF includes high-level guidance based on e-snaps lessons learned and U.S. Department of Housing and Urban Development (HUD) e-snaps resources — what to know before starting your application, key considerations, and resources.`,
    },
    {
      heading: "CoC NOFO Explained in 10 Minutes",
      url: "https://youtu.be/XQEj8sf7hP8",
      external: true,
      text: `This ~10-minute video breaks down the CoC NOFO for organizations interested in applying for CoC grants. The CoC NOFO process can feel confusing at first, but the pieces fall into place over time. We hope this video, along with resources from your CoC and other partners, provides useful context as you explore the CoC NOFO process.`,
    },
    {
      heading:
        "HUD Fundamentals: Introduction to HUD Homelessness Assistance Programs",
      url: "https://youtu.be/1hBG3sErJMw",
      external: true,
      text: `This ~15-minute video provides a high-level introduction to HUD and its Homelessness Assistance Programs, with a focus on the CoC (and Emergency Solutions Grants (ESG)) program.`,
    },
    {
      heading: "HUD Fundamentals: Start-Up Essentials for Grantees",
      url: "https://youtu.be/CAqbz1EGxfI",
      external: true,
      text: `This ~30-minute video introduces seven key concepts for prospective CoC (and ESG) applicants to consider early in the grant-seeking process. By exploring these concepts early, organizations can start thinking about how a CoC (or ESG grant) might affect their operations.`,
    },
  ],
};

// Blog (/blog)
export const blogPageContent: BlogPageContent = {
  seo: {
    title: "Blog | Chelsey Mandell",
    description: "Thoughts, stories and ideas.",
    image: identity.logo,
  },
  subtitle: "Thoughts, stories and ideas.",
};
