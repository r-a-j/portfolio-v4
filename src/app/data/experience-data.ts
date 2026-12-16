import { Experience } from "../shared/types/experience-details";

export const EXPERIENCES: Experience[] = [
  {
    id: 5,
    role: 'Applied ML & Computer Vision Engineer (Working Student)',
    company: 'PartikelART Solution GmbH',
    company_url: 'https://partikel-art.de/',
    company_logo_url: 'experience/partikelart/PartikelART-Logo.svg',
    logoStyle: 'wide-light',
    summary:
      'Applied ML, computer vision, and full-stack engineer turning slow lab microscopy into automated on-site inspection in 4-12s (iPhone 16 Pro, <60s SLA): trained PyTorch FPN (0.8670 val Dice) and U2-Net models on NVIDIA GH200 GPUs, shipped tiled ONNX Runtime WASM + cross-polarization OpenCV metrology, and built Dockerized Label Studio (SAM 2.1 / U-Net) pre-annotation (~10x faster).',
    description: [
      {
        category: 'Models, GPU Training & Quantization',
        items: [
          { text: 'Trained production PyTorch FPN (timm-mobilenetv3_large_100, 4.89M params, 18.74 MiB FP32 ONNX) achieving 0.8670 val Dice and 0.9942 val pixel accuracy (911 train / 228 val 512x512 crops) on Linux NVIDIA GH200 (Hopper, native BF16) GPUs (~8.1-8.9s/epoch, 14.3-15.5 min per 85-epoch run; S3-compatible CLI dataset sync).' },
          { text: 'Benchmarked 5 FPN variants, U2-Net / U2-NetP (deep supervision + FocalTverskyLoss), Mask R-CNN (Detectron2), SegFormer, and U-Net++ across particle segmentation workloads.' },
          { text: 'Applied ONNX Runtime graph preprocessing (706 -> 364 nodes) and dynamic QUInt8 ONNX quantization on U2-NetP, cutting model size by -68.5% (4.41 to 1.39 MiB).' }
        ]
      },
      {
        category: 'Production Edge Inference & OpenCV Metrology',
        items: [
          { text: 'Shipped 512x512 sliding-window tiling (20% overlap, reflection padding) via ONNX Runtime WASM (12 threads, intentionally bypassing WebGL/WebGPU to avoid iOS WebKit JIT hangs), delivering 4-12s end-to-end mobile analysis on iPhone 16 Pro inside the <60s SLA.' },
          { text: 'Fused neural masks with HSV saturation/value recovery and engineered OpenCV/TypeScript metrology (convex-hull Feret max/min calipers, distance-transform inscribed circles, and dual-shot polarized/non-polarized brightness and gloss metal classification) for VDA 19.1 / ISO 16232 cleanliness analysis.' },
          { text: 'Extracted true unrolled lengths of curved fibers via 256-entry LUT Zhang-Suen skeletonization with spur pruning, slenderness, and solidity checks.' }
        ]
      },
      {
        category: 'Human-in-the-Loop Labeling, QA & Verification',
        items: [
          { text: 'Built Dockerized Label Studio human-in-the-loop pre-annotation backends integrating SAM 2.1 Hiera-Large (BF16/TF32) interactive brush masks and U-Net approxPolyDP polygon pre-annotation with programmatic Azure Blob Storage sync (~10x faster dataset creation).' },
          { text: 'Implemented automated CV regression tests up to 4,455 particles/image (+/-1% count, +/-0.01 coverage) alongside OpenCV WASM memory-leak stress checks.' },
          { text: 'Built ORB/RANSAC and shift-aligned rotational repeatability validation (74.1%-79.7% pairwise overlap across 0/90/180/270 deg) and 9-trap reference optical microscope benchmarking across 9 Illig cleanliness size bins (0-25 um to >1000 um).' }
        ]
      },
      {
        category: 'Full-Stack Product, Startup Award & Teaching',
        items: [
          { text: 'Shipped production features across a shared Nx monorepo unifying the Ionic/Angular/Capacitor mobile inspection app, customer web portal, and NestJS API; eliminated UI lag on dense 3,000+ particle scenes via contour-hash measurement memoization.' },
          { text: 'Hired directly after presenting my TU Dortmund Industrial Data Science 2 PoC to the co-founder; contributed core ML and software engineering as PartikelART won 1st Place (Wilo-Foundation) and the TU capital VC Seed Special Prize at TU Start-up Award 2025, earning an unreserved Managing Director reference letter.' },
          { text: 'Delivered core ML, computer vision, and full-stack capabilities for an automotive & industrial inspection platform (including lead OEM client BMW) and co-delivered an invited guest lecture for M.Sc. Industrial Data Science 1 at TU Dortmund.' }
        ]
      }
    ],
    duration: 'Oct 2024 - Nov 2026',
    location: 'Dortmund, Germany · On-site',
    documents: [
      {
        label: 'Reference Letter (EN)',
        url: 'docs/Arbeitszeugnis_PartikelART_EN.pdf',
        lang: 'EN',
      },
      {
        label: 'Arbeitszeugnis (DE)',
        url: 'docs/Arbeitszeugnis_PartikelART_DE.pdf',
        lang: 'DE',
      },
    ],
    media: [
      {
        url: 'recognition/tu-award-team.webp',
        caption: 'PartikelART team winning 1st Place & TU capital Special Prize at TU Start-up Award 2025',
      },
      {
        url: 'recognition/partikelart-lightbox-app.webp',
        caption: 'PartikelART LightBox hardware running live mobile inspection (automated object sizing and shape metrics)',
      },
      {
        url: 'recognition/tu-award-trophy.webp',
        caption: '1st Place Trophy, TU Start-up Award 2025 (CET & Wilo-Foundation)',
      },
      {
        url: 'recognition/tu-capital-certificate.webp',
        caption: 'TU capital Special Prize certificate (Sonderpreis Urkunde)',
      },
      {
        url: 'recognition/tu-award-stage.webp',
        caption: 'Finalists and award winners on stage at TU Start-up Award 2025',
      },
    ]
  },
  {
    id: 4,
    role: 'Software Engineer',
    company: 'ADVISORI FTC GmbH',
    company_url: 'https://www.advisori.de/',
    company_logo_url: 'experience/advisori/Advisori-Logo.svg',
    logoStyle: 'wide-light',
    summary:
      'Built an AWS Bedrock / Claude 3 test-validation tool, restructured internal Retool RBAC workflows, and delivered a full-stack Angular + Spring Boot booking platform.',
    description: [
      {
        category: 'AI Hackathon',
        items: [
          { text: 'Built automated test-case validation tool using Zephyr API, AWS Bedrock, Claude 3 prompt engineering, and a custom Chrome extension.' },
          { text: 'Delivered working AI integration within a 2-day company hackathon timeline.' }
        ]
      },
      {
        category: 'Retool (Internal Operations App)',
        items: [
          { text: 'Restructured user role hierarchies and permissions across departments using dynamic queries and multi-select filters.' },
          { text: 'Enabled state persistence through URL parameters, allowing custom views and filters to be shared across teams.' }
        ]
      },
      {
        category: 'Room Reservation System (Roomify)',
        items: [
          { text: 'Designed and built full-stack room booking system using Angular, Spring Boot, PostgreSQL, and RESTful APIs.' },
          { text: 'Implemented CORS policies and JWT authentication to secure cross-origin requests and user sessions.' },
          { text: 'Delivered via Agile SCRUM sprints managed on Azure DevOps.' }
        ]
      }
    ],
    duration: 'Feb 2024 – Sep 2024',
    location: 'Frankfurt am Main, Germany · Remote',
    media: [
      { url: 'experience/advisori/ADV1.jpeg', caption: 'ADVISORI FTC GmbH team and engineering workspace' },
      { url: 'experience/advisori/ADV2.jpeg', caption: 'ADVISORI FTC GmbH project work' },
    ]
  },
  {
    id: 3,
    role: 'Freelance Web Developer',
    company: 'Freelance',
    company_url: '#',
    company_logo_url: 'experience/freelance/freelance_icon.png',
    logoStyle: 'icon',
    summary:
      'Delivered CLASSBOOK, an online education portal with .NET Core, MSSQL, Razorpay payments, and Firebase Cloud Messaging.',
    description: [
      {
        category: '',
        items: [
          { text: 'Developed CLASSBOOK, an online educational portal connecting students, instructors, and partners.' },
          { text: 'Built backend in .NET Core with MSSQL, integrating Razorpay payments and Firebase Cloud Messaging (FCM).' },
          { text: 'Exposed REST APIs to support mobile app client integration.' }
        ]
      },
    ],
    duration: 'Jan 2021 – Mar 2021',
    location: 'Surat, India',
    media: []
  },
  {
    id: 2,
    role: 'Junior .NET Developer (Promoted from Trainee)',
    company: 'Xcellence-IT',
    company_url: 'https://www.xcellence-it.com/',
    company_logo_url: 'experience/xcellenceit/Xcellence-IT-Logo.webp',
    logoStyle: 'wide-light',
    summary:
      'Joined in 7th semester as a Software Developer Trainee and converted full-time to Junior .NET Developer. Earned nopCommerce Certified Developer status while shipping ASP.NET Core / .NET Framework plugins, SVG-to-logo REST APIs, automated multi-source Power BI reports, and Dockerized web apps.',
    description: [
      {
        category: 'Full-Stack .NET, nopCommerce & APIs',
        items: [
          { text: 'Developed and upgraded modular e-commerce plugins on nopCommerce using Microsoft .NET Framework, .NET Core, C#, LINQ, JavaScript, and jQuery, earning official nopCommerce Certified Developer certification.' },
          { text: 'Built a REST API service generating logos from SVGs, documented endpoints with Swagger/OpenAPI, and optimized Microsoft SQL Server database queries for production workloads.' },
          { text: 'Configured, customized, and maintained client web applications and production systems across releases.' }
        ]
      },
      {
        category: 'BI Reporting, Containerization & Progression',
        items: [
          { text: 'Built automated Microsoft Power BI reports integrating multiple data sources for operational and business reporting.' },
          { text: 'Implemented Docker containerization for web applications to standardize build and deployment environments.' },
          { text: 'Joined as a Software Developer Trainee (Jan – Jun 2019), earned promotion to Junior Software Developer (Jul 2019 – Dec 2020), and contributed across requirement analysis, effort estimation, and code reviews.' }
        ]
      }
    ],
    duration: 'Jan 2019 – Dec 2020',
    location: 'Surat, India · On-site',
    documents: [
      {
        label: 'CEO Letter of Recommendation',
        url: 'docs/LOR_XcellenceIT_CEO.pdf',
        lang: 'EN',
      },
      {
        label: 'Experience & Relieving Certificate',
        url: 'docs/Experience_Certificate_XcellenceIT.pdf',
        lang: 'EN',
      },
    ],
    media: [
      {
        url: 'experience/xcellenceit/nopCommerceDays.webp',
        caption: 'Xcellence-IT team with the nopCommerce core team at #nopCommerceDays (Raj Pawar, far left)',
      },
    ]
  }
];
