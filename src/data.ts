export type ProjectImage = { src: string; alt: string; title: string; description: string }
export type Project = {
  id: string; title: string; category: string; description: string; contribution: string
  details: string[]; tech: string[]; featured?: boolean; internal?: boolean
  cover?: ProjectImage; gallery?: ProjectImage[]; demoUrl?: string; sourceUrl?: string
}
export const profile = {
  name: 'Rance Kayron L. Rios', headline: 'Full-Stack Developer · Exploring DevOps',
  email: 'rancekayronrios@gmail.com', phone: '+639636213463',
  github: 'https://github.com/Rxnceeee', location: 'Quezon City, Philippines',
}
export const resumes = [
  { label: 'Backend Developer', pdf: '/resumes/Rance_Rios_Backend_Resume.pdf', docx: '/resumes/Rance_Rios_Backend_Resume.docx' },
  { label: 'Entry-Level DevOps', pdf: '/resumes/Rance_Rios_DevOps_Resume.pdf', docx: '/resumes/Rance_Rios_DevOps_Resume.docx' },
]
export const skills = [
  { title: 'Backend & data', note: 'Where most of my work starts.', items: ['Python', 'FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'SQL', 'MySQL', 'Microsoft SQL Server', 'SQLAlchemy'] },
  { title: 'Interfaces & integration', note: 'Connecting the application together.', items: ['TypeScript', 'JavaScript', 'Vue 3', 'React', 'Next.js', 'HTML', 'CSS', 'VB.NET', '.NET 4.8'] },
  { title: 'Authentication & access', note: 'Supporting application workflows.', items: ['Microsoft Entra ID / MSAL', 'JWT', 'bcrypt', 'Role-based access control'] },
  { title: 'Containers & tooling', note: 'Hands-on setup and troubleshooting.', items: ['Docker', 'Podman', 'Git', 'GitHub', 'Makefile workflows', 'Postman', 'SSMS', 'XAMPP', 'Railway'] },
]
export const experience = [
  'Developed an internal cheque-printing system using FastAPI and Vue 3, integrating Microsoft Entra ID SSO, local authentication, JWT sessions, and a .NET/ESC-P print agent for dot-matrix printing over the LAN.',
  'Extended an IT Asset Management System with bulk imports and batch views using FastAPI, Next.js, and SQLAlchemy.',
  'Contributed to account approvals, notifications, role-based access workflows, and backend organization across API routing, business logic, and database access.',
  'Contributed to audit logging and application observability using OpenTelemetry, Elasticsearch, and Kibana.',
  'Supported application setup and troubleshooting with Docker, Podman, and Makefile workflows; investigated authentication, email delivery, database migrations, and frontend/backend integration issues.',
  'Participated in manual testing of internal systems and continued contributing after completing the required OJT hours.',
]
export const projects: Project[] = [
  {
    id: 'cheque-printing', title: 'Cheque Printing System', category: 'FMC · Internal application', featured: true, internal: true,
    description: 'A business application connecting authenticated users to a local dot-matrix cheque-printing workflow.',
    contribution: 'Developed the application across backend APIs, frontend interfaces, authentication, and print-agent integration; deployed it on a local server over LAN.',
    details: ['Integrated Microsoft Entra ID SSO with MSAL, bcrypt-based local authentication, and JWT sessions.', 'Connected a .NET/ESC-P print agent to support dot-matrix cheque printing.'],
    tech: ['Python', 'FastAPI', 'Vue 3', 'Docker', '.NET 4.8', 'MSAL'],
    cover: { src: '/images/projects/cheque-printing/overview.svg', alt: 'Conceptual flow from application sign-in through the print agent to a LAN printer.', title: 'From sign-in to print', description: 'Conceptual workflow diagram based on the described project. This is not an application screenshot.' },
    gallery: [{ src: '/images/projects/cheque-printing/overview.svg', alt: 'Sign-in, application, and print-agent stages of the cheque-printing workflow.', title: 'Authentication meets physical output', description: 'Microsoft Entra ID or local authentication supports the application workflow; a .NET/ESC-P agent integrates dot-matrix printing over LAN. Conceptual diagram, not a system screenshot.' }],
  },
  {
    id: 'asset-management', title: 'IT Asset Management', category: 'FMC · Feature contributions', featured: true, internal: true,
    description: 'Feature development for a business system used to manage IT assets and related data workflows.',
    contribution: 'Extended an existing application with bulk imports and batch views, working across FastAPI, Next.js, and SQLAlchemy.',
    details: ['Contributed features within an existing application.', 'Worked across backend and frontend integration for asset-management features.'],
    tech: ['FastAPI', 'Next.js', 'TypeScript', 'SQLAlchemy'],
    cover: { src: '/images/projects/asset-management/overview.svg', alt: 'Conceptual illustration of bulk data entering an asset workflow and appearing in batch views.', title: 'Working with asset data', description: 'Conceptual feature diagram, not a screenshot or a full system architecture.' },
    gallery: [{ src: '/images/projects/asset-management/overview.svg', alt: 'Bulk import and batch-view features represented as connected stages.', title: 'Bulk imports and batch views', description: 'The diagram highlights my feature contributions to the existing asset-management application. It does not depict internal records or the full system architecture.' }],
  },
  {
    id: 'appointment-tracking', title: 'Appointment & Document Tracking', category: 'Academic · Web application', featured: true,
    description: 'A client-admin portal for managing appointments and tracking document status, with automated email notifications.',
    contribution: 'Built appointment and document-status workflows with authentication, role-based access, scheduled jobs, and Gmail API integration; deployed on Railway.',
    details: ['Used Node.js, Express, and MySQL for application logic and relational data.', 'Integrated scheduled jobs and Gmail notifications to support status updates.'],
    tech: ['JavaScript', 'Node.js', 'Express', 'MySQL', 'Gmail API', 'Railway'],
    cover: { src: '/images/projects/appointment-tracking/overview.svg', alt: 'Conceptual appointment and document workflow with email notifications.', title: 'Keeping clients informed', description: 'Conceptual workflow illustration, not an application screenshot.' },
    gallery: [{ src: '/images/projects/appointment-tracking/overview.svg', alt: 'Appointment, document-status, and notification stages.', title: 'Appointments, status, and notifications', description: 'A conceptual view of the client-admin workflow and automated Gmail notifications. The application uses authentication and role-based access.' }],
  },
  {
    id: 'dental-clinic', title: 'Dental Clinic Management', category: 'Academic · Desktop application',
    description: 'A desktop application covering patient records, billing, pharmacy sales, inventory, and QR/barcode scanning.',
    contribution: 'Developed clinic-management workflows using VB.NET, Microsoft SQL Server, and GUNA UI.',
    details: ['Connected patient, billing, and inventory workflows in a desktop interface.'], tech: ['VB.NET', 'Microsoft SQL Server', 'GUNA UI'],
  },
  {
    id: 'client-orders', title: 'Client Orders & Inquiries', category: 'Academic · Web application',
    description: 'A web platform for managing client orders and inquiries with automated email notifications.',
    contribution: 'Developed order and inquiry workflows using JavaScript, PHP, MySQL, and the Gmail API.',
    details: ['Integrated automated email notifications into the client workflow.'], tech: ['JavaScript', 'PHP', 'MySQL', 'Gmail API'],
  },
  {
    id: 'library-management', title: 'Library Management', category: 'Academic · Web application',
    description: 'A browser-based system for book cataloging, borrowing, and returns.',
    contribution: 'Developed library workflows using JavaScript, Node.js, Express, and MySQL.',
    details: ['Implemented book cataloging and borrower/return management backed by relational data.'], tech: ['JavaScript', 'Node.js', 'Express', 'MySQL'],
  },
]
