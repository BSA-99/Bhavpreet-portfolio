export interface WorkBullet {
  /** Short title for the bullet, used only on the detail page where
   *  each point gets its own block. The list on the home page renders
   *  `text` alone. */
  heading: string;
  text: string;
  bold?: string[];
}

export interface WorkPhoto {
  /** Caption doubles as the placeholder label until a real file exists,
   *  so an empty slot still says what belongs in it. */
  caption: string;
  src?: string;
  alt?: string;
  /** Crop bias for photos taller than the 16/10 gallery frame — full-body
   *  portrait shots lose more than half their height to a centred crop,
   *  so this keeps the subject's face in frame instead of their torso. */
  imagePosition?: string;
  /** CSS aspect-ratio matching the source file's own pixel dimensions
   *  ("width / height"), so the gallery frame fits the photo exactly
   *  instead of cropping it or letterboxing empty space around it. */
  aspectRatio?: string;
}

export interface WorkEntry {
  id: string;
  /** URL segment for /work/[slug]. */
  slug: string;
  index: string;
  role: string;
  company: string;
  location: string;
  dates: string;
  /** Two or three words for the meta rail and the detail-page eyebrow. */
  focus: string;
  accent: "blue" | "orange";
  stack: string[];
  /** Lead paragraphs on the detail page. */
  summary: string[];
  bullets: WorkBullet[];
  photos: WorkPhoto[];
}

export const workEntries: WorkEntry[] = [
  {
    id: "cloud-coe-coop",
    slug: "cloud-centre-of-excellence-coop",
    /* Numbering is chronological, not list order: 01 is the earliest
       term. The list below runs newest-first, so these read 03, 02, 01
       down the page — which is the point. Numbering by list position
       put "01" on the most recent term, whose own summary opens "My
       third co-op term". */
    index: "02",
    role: "Cloud Administrator Intern",
    company: "Sobeys Inc.",
    location: "Stellarton, NS",
    dates: "May 2026 - Aug 2026",
    focus: "Governance & Identity",
    accent: "blue",
    stack: [
      "KQL",
      "Azure Policy",
      "Entra ID / SCIM",
      "Databricks",
      "Python",
      "ServiceNow",
    ],
    summary: [
      "My most recent co-op term, spent on identity, governance and lifecycle work across a large Azure estate: reconciling identity between Microsoft Entra ID and Databricks, building policy so resources are protected automatically, and finding what had drifted out of compliance.",
      "Much of the term was coordination as much as engineering — retiring legacy infrastructure with the Windows, Linux/Unix and SAP Basis teams through formal change management, and assessing virtual machines with the application owners who depend on them.",
    ],
    bullets: [
      {
        heading: "Identity integration and REST APIs",
        text: "Resolved Microsoft Entra ID and Databricks user and group synchronization discrepancies using SCIM REST API PATCH operations, achieving zero identity discrepancies after reconciliation.",
        bold: ["SCIM REST API"],
      },
      {
        heading: "Cloud governance and Azure Policy",
        text: "Used KQL to identify 1,105 unlocked resource groups across 14 Azure subscriptions, then developed Azure Policy controls to automate deletion-lock deployment, validated in a test environment before broader implementation.",
        bold: ["KQL", "Azure Policy"],
      },
      {
        heading: "Infrastructure automation and lifecycle management",
        text: "Used Python automation to classify 479 legacy OS disks and coordinated their retirement with Windows, Linux/Unix and SAP Basis teams through ServiceNow RFC/CAB processes, without downstream disruption.",
        bold: ["Python automation"],
      },
      {
        heading: "Monitoring and root cause analysis",
        text: "Traced missing diagnostic logging to a deleted Log Analytics workspace and restored logging for 137 Azure Key Vaults and Network Security Groups; contributed to TLS 1.0/1.1 and SFTP retirement remediation.",
        bold: ["root cause", "Log Analytics"],
      },
      {
        heading: "Infrastructure modernization",
        text: "Assessed 1,837 Azure virtual machines across 10 subscriptions, evaluating compatibility, technical dependencies and operational risks with application owners.",
        bold: ["1,837 Azure virtual machines"],
      },
    ],
    photos: [
      {
        caption: "Award recognition",
        src: "/images/work/cloud-coe-2026-award.jpg",
        alt: "Bhavpreet receiving an award in front of the Sobeys sign",
        aspectRatio: "572 / 751",
      },
      {
        caption: "Team retirement sync",
        src: "/images/work/cloud-coe-2026-signage.jpg",
        alt: "Bhavpreet outside the Sobeys office entrance",
        aspectRatio: "1050 / 1400",
      },
    ],
  },
  {
    id: "cloud-devops-intern",
    slug: "cloud-devops-intern",
    index: "01",
    role: "Cloud & DevOps Intern",
    company: "Sobeys Inc.",
    location: "Stellarton, NS",
    dates: "May 2025 - Dec 2025",
    focus: "CI/CD & Automation",
    accent: "orange",
    stack: [
      "Azure DevOps",
      "Workload Identity Federation",
      "ARM Template Specs",
      "PowerShell",
      "Azure Key Vault",
      "Azure Data Factory",
      "BigQuery",
      "SQL",
    ],
    summary: [
      "My first technical role at Sobeys, centred on making Azure delivery more secure and less manual: moving deployment pipelines off stored secrets, automating Key Vault auditing, and setting up managed-identity access consistently across every environment.",
      "Alongside that, I audited Azure resources for configuration issues and cleanup opportunities, and used SQL to analyze billed BigQuery usage across Google Cloud projects.",
    ],
    bullets: [
      {
        heading: "CI/CD and secure authentication",
        text: "Contributed to migrating Azure DevOps CI/CD pipelines from client-secret authentication to Workload Identity Federation, developing four ARM Template Specs and validating deployments to eliminate reliance on long-lived credentials.",
        bold: ["Workload Identity Federation"],
      },
      {
        heading: "PowerShell automation",
        text: "Automated Azure Key Vault auditing and access management tasks using PowerShell, reducing repetitive manual cloud governance work.",
        bold: ["PowerShell"],
      },
      {
        heading: "Identity and access management",
        text: "Configured managed-identity RBAC for Azure Data Factory across DEV, QA, STG and PROD environments.",
        bold: ["managed-identity RBAC"],
      },
      {
        heading: "Cloud resource governance",
        text: "Audited approximately 770 Azure Logic Apps and reviewed App Service Plans, App Registrations and other Azure resources for configuration issues, utilization and cleanup opportunities.",
        bold: ["770 Azure Logic Apps"],
      },
      {
        heading: "Cloud cost and data analysis",
        text: "Used SQL to analyze approximately 771 TiB of billed BigQuery usage across Google Cloud projects and SKUs.",
        bold: ["SQL", "BigQuery"],
      },
    ],
    photos: [
      {
        caption: "Azure environment setup",
        src: "/images/work/cloud-coe-2025-office.jpg",
        alt: "Bhavpreet outside the Sobeys office entrance",
        aspectRatio: "1400 / 1050",
      },
    ],
  },
];

export function getWorkEntry(slug: string) {
  return workEntries.find((entry) => entry.slug === slug);
}

/**
 * Previous and next terms, for the pager at the foot of a detail page.
 *
 * `workEntries` is ordered newest-first, so array order runs backwards
 * through time: the entry at `i + 1` is the *earlier* term. "Previous"
 * and "next" here mean earlier and later chronologically, which is what
 * the pager labels claim — indexing them the other way round is what
 * made "Next term" point at the term that came before.
 */
export function getWorkNeighbours(slug: string) {
  const i = workEntries.findIndex((entry) => entry.slug === slug);
  if (i === -1) return { previous: undefined, next: undefined };
  return {
    previous: i < workEntries.length - 1 ? workEntries[i + 1] : undefined,
    next: i > 0 ? workEntries[i - 1] : undefined,
  };
}
