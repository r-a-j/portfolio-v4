import { ProjectDetails } from '../shared/types/project-details';

export const PROJECTS: ProjectDetails[] = [
    {
        id: 'metal-nonmetal-classification',
        title: 'Particle Classification & Segmentation (VDA 19.1)',
        description: '2024 VDA 19.1 vision benchmark (YOLOv8s/n/m detection, YOLOv9c-seg / YOLOv8s-seg instance segmentation, CNN & MobileNetV2 classification) whose glare error analysis led directly to PartikelART production.',
        thumbnail: 'projects/metal-nonmetal-classification/metal-nonmetal-classification_thumb.webp',
        githubLink: 'https://github.com/r-a-j/Particle-Classification-and-Segmentation',
        githubReadmeUrl: 'https://raw.githubusercontent.com/r-a-j/Particle-Classification-and-Segmentation/refs/heads/main/README.md',
        techStack: ['Python', 'PyTorch', 'TensorFlow', 'YOLOv8', 'YOLOv9-seg', 'U-Net', 'OpenCV', 'Gradio', 'TypeScript'],
        rating: 5,
        category: 'Deep Learning',
        year: 2024,
        language: 'Python',
        caseStudy: {
            context: 'TU Dortmund · Industrial Data Science 2 (2024 Research)',
            role: 'Team of 5 · U-Net, MobileNetV2, Gradio App & Error Analysis',
            subtitle:
                'Benchmarking object detection, instance segmentation, and classification of metallic vs. non-metallic contaminants across microscope and smartphone domains. Its confusion-matrix glare analysis led directly to my two-year Applied ML role at PartikelART Solution GmbH.',
            metrics: [
                {
                    value: '0.8245 mAP@0.5',
                    label: 'YOLOv8s Mobile Detect (Val)',
                    detail: 'Best mAP@0.5 0.8245 (ep 144: P 0.7925, R 0.7667, F1 0.7794) and 0.6492 mAP@0.5:0.95; PR AP 0.834 metal / 0.806 nonmetal.',
                },
                {
                    value: '0.7173 Mask mAP',
                    label: 'YOLOv9c-seg Microscope (Val)',
                    detail: 'Best Mask mAP@0.5 0.7173 and Mask mAP@0.5:0.95 0.5363 (Box mAP@0.5 0.7128, 0.5652 mAP@0.5:0.95); YOLOv8s-seg hit 0.7329 Box / 0.6842 Mask mAP@0.5.',
                },
                {
                    value: '0.97 / 1.00 AP',
                    label: 'CNN & MobileNetV2 (Val)',
                    detail: 'Microscope HD CNN reached 0.97 (metal) and 1.00 (nonmetal) PR AP (~96% peak val acc); MobileNetV2 hit 90.15% initial / 87.88% fine-tuned val acc (132 val samples).',
                },
                {
                    value: '31% Glare Error',
                    label: 'Key Finding -> Production',
                    detail: 'Mobile confusion matrix exposed 31% of nonmetal particles misclassified as metal under phone glare, directly motivating PartikelART\'s cross-polarization pipeline.',
                },
            ],
            problem:
                'In automotive & industrial inspection, microscopic metallic chips and non-metallic debris on components can cause short circuits or premature wear. Traditional VDA 19.1 cleanliness checks rely on slow laboratory microscopy. In this 2024 TU Dortmund research collaboration with PartikelART Solution GmbH, our 5-student team benchmarked whether lightweight vision models could detect, segment, and classify metal vs. non-metal contaminants across high-resolution microscope captures and low-resolution smartphone photos.',
            ownership:
                'Within Group 3 (5 M.Sc. Data Science students), I built and iterated on the custom Keras U-Net segmentation pipeline (including scripts converting YOLO bounding boxes into binary masks across 5 runs with LR scheduling and augmentation), trained and exported the MobileNetV2 transfer-learning classifier to TensorFlow Lite, and wrote the Gradio web app combining YOLO detection, OpenCV contour-based CNN inference, and a 17-transform augmentation utility. I also authored the evaluation and confusion-matrix error analysis comparing all architectures.',
            approachHeading: 'Data, Models & Confusion-Matrix Analysis',
            approach: [
                {
                    label: '01 · Data & Labeling',
                    title: 'Microscope vs. Mobile Phone Domains',
                    description:
                        'Standardized microscope crops to 128x128 grayscale for CNN classification with geometric augmentation (rotation, shifts, shear, zoom, flips). Annotated 1,024 full images at 640x640 with bounding boxes and instance masks (2,657 labeled boxes across metal/nonmetal) for YOLO and U-Net experiments.',
                },
                {
                    label: '02 · Multi-Task Benchmark',
                    title: 'YOLOv8s/n/m, YOLOv9c-seg, CNN & U-Net',
                    description:
                        'Benchmarked Ultralytics YOLOv8s (mobile), YOLOv8n and YOLOv8m (microscope) for 2-class object detection, YOLOv9c-seg and YOLOv8s-seg for instance segmentation, a 3-block Conv2D CNN (microscope HD) and two-stage MobileNetV2 (mobile, TFLite export) for classification, plus a scratch 640x640 Keras U-Net.',
                },
                {
                    label: '03 · Confusion-Matrix Diagnosis',
                    title: 'Quantifying Glare & Background Failure Modes',
                    description:
                        'Packaged inference into a 3-tab Gradio interface and audited Ultralytics validation curves and confusion matrices. Isolated two concrete bottlenecks: 31% of mobile nonmetal particles misclassified as metal under smartphone specular glare, and microscope background false positives concentrated on nonmetal debris.',
                },
            ],
            resultsTable: {
                title: 'Verified 2024 VDA 19.1 Validation Benchmark (Ultralytics & Keras Val Splits)',
                subtitle:
                    'Exact validation-split metrics extracted from saved results.csv, PR curves, and training logs across microscope and mobile domains.',
                columns: ['Model', 'Task & Domain', 'Split / Sample', 'Primary Val Metric', 'Secondary Val Metrics'],
                rows: [
                    {
                        cells: ['YOLOv8s (200 ep.)', '2-Class Detect · Mobile', 'Ultralytics Val', '0.8245 mAP@0.5 (ep 144)', '0.6492 mAP@0.5:0.95 · P 0.7925 / R 0.7667 / F1 0.7794 · PR AP 0.834 / 0.806'],
                        highlight: true,
                    },
                    {
                        cells: ['YOLOv8n (100 ep.)', '2-Class Detect · Microscope HD', 'Ultralytics Val', '0.7621 mAP@0.5 (ep 84)', '0.5257 mAP@0.5:0.95 · PR AP 0.790 metal / 0.721 nonmetal (0.756 all)'],
                    },
                    {
                        cells: ['YOLOv8m (100 ep.)', '2-Class Detect · Microscope', 'Val (460 GT objs)', '0.7578 mAP@0.5 (ep 68)', '0.5176 mAP@0.5:0.95 · Low cross-class error (4.3%-6.6%); BG FPs on nonmetal'],
                    },
                    {
                        cells: ['YOLOv9c-seg (100 ep.)', 'Instance Seg · Microscope', 'Ultralytics Val', '0.7173 Mask mAP@0.5', '0.5363 Mask mAP@0.5:0.95 · Box 0.7128 mAP@0.5 / 0.5652 mAP@0.5:0.95'],
                    },
                    {
                        cells: ['YOLOv8s-seg (471 ep.)', 'Instance Seg · Microscope', 'Ultralytics Val', '0.6842 Mask mAP@0.5', '0.7329 Box mAP@0.5 · 0.4946 Mask mAP@0.5:0.95'],
                    },
                    {
                        cells: ['Microscope HD CNN', '2-Class Clf · Microscope', 'Validation Split', 'PR AP 0.97 / 1.00', '~96% peak val accuracy over 21 epochs (metal 0.97, nonmetal 1.00 AP)'],
                    },
                    {
                        cells: ['MobileNetV2 (128x128)', '2-Class Clf · Mobile', 'Val (132 samples)', '90.15% Initial Val Acc', '87.88% fine-tuned val acc (58 metal, 74 nonmetal); exported to TFLite'],
                    },
                    {
                        cells: ['Keras U-Net (50 ep.)', 'Binary Seg · Box Masks', 'Validation Split', '92.52% Peak Val Acc', 'Unstable (32.82% at ep 49; 0.2219 best val loss) due to coarse box masks'],
                    },
                ],
                footnote:
                    'All figures above are validation-split metrics (no separate held-out test set). Mobile YOLOv8s peaked at 0.8245 mAP@0.5 (ep 144) before overfitting to 0.6653 by ep 200. Normalized mobile confusion matrix revealed 31% of nonmetal instances were misclassified as metal under phone glare.',
            },
            figuresHeading: 'Validation Predictions & Curves',
            figuresIntro:
                'Unedited validation batches and evaluation curves from the 2024 TU Dortmund IDS 2 benchmark. Click any figure to inspect full resolution.',
            figures: [
                {
                    src: 'projects/metal-nonmetal-classification/yolo-microscope-segment.webp',
                    badge: 'YOLOv9c-seg · Microscope',
                    title: 'Microscope Instance Segmentation',
                    caption:
                        'Validation instance masks on textured filter membranes isolating reflective metallic flakes and looped non-metal fibers (0.7173 Mask mAP@0.5).',
                    surface: 'dark',
                },
                {
                    src: 'projects/metal-nonmetal-classification/yolo-mobile-detect.webp',
                    badge: 'YOLOv8s · Mobile',
                    title: 'Mobile Phone Detection Batch',
                    caption:
                        'Validation predictions on smartphone photos detecting metallic shavings and chips alongside non-metal fragments (0.8245 peak mAP@0.5).',
                    surface: 'dark',
                },
                {
                    src: 'projects/metal-nonmetal-classification/yolo-microscope-detect.webp',
                    badge: 'YOLOv8n / m · Microscope',
                    title: 'Microscope Detection Grid (4x4)',
                    caption:
                        'Validation microscope batch showing strong recall on isolated metallic particles and background false positives concentrated on textured non-metal debris.',
                    surface: 'dark',
                },
                {
                    src: 'projects/metal-nonmetal-classification/cnn-microscope-pr-curve.webp',
                    badge: 'Microscope HD CNN · PR Curve',
                    title: 'CNN Precision-Recall (Microscope)',
                    caption:
                        'Precision-Recall curve achieving Average Precision of 0.97 for metal (met) and 1.00 for non-metal (nichtmet) on microscope crops.',
                    surface: 'light',
                },
                {
                    src: 'projects/metal-nonmetal-classification/yolo-mobile-pr-curve.webp',
                    badge: 'YOLOv8s · PR Curve',
                    title: 'YOLOv8s Precision-Recall (Mobile)',
                    caption:
                        'Mobile detection Precision-Recall curve reaching 0.820 mAP@0.5 (0.834 metal, 0.806 nonmetal) at peak checkpoint selection.',
                    surface: 'light',
                },
                {
                    src: 'projects/metal-nonmetal-classification/unet-training-curves.webp',
                    badge: 'Keras U-Net · Diagnostics',
                    title: 'U-Net Instability Diagnostics',
                    caption:
                        'Training loss dropped smoothly while validation accuracy swung from 92.52% down to 32.82% by epoch 49, showing why box-derived masks fail on fine contours.',
                    surface: 'light',
                },
            ],
            followUp: {
                eyebrow: 'Oct 2024 - Nov 2026 · Production Continuation at PartikelART',
                title: 'How This Research Led Directly Into Production at PartikelART',
                intro:
                    'Following the final Industrial Data Science 2 presentation, PartikelART co-founder Dr.-Ing. Ronny Zwinkau hired me in October 2024 as an Applied ML & Computer Vision Engineer (Working Student), and in 2025 our team won 1st Place at the TU Start-up Award. Translating the 2024 research findings into automotive & industrial VDA 19.1 / ISO 16232 production drove four concrete architectural shifts:',
                items: [
                    {
                        title: 'Production PyTorch FPN (0.8670 Val Dice) & Tiled ONNX WASM',
                        description:
                            'Replaced whole-frame bounding boxes with PyTorch FPN (timm-mobilenetv3_large_100, 4.89M params, 0.8670 val Dice, 0.9942 val pixel acc on NVIDIA GH200 BF16) and quantized U2-NetP (-68.5% ONNX size via dynamic QUInt8). Shipped 512x512 sliding-window tiling (20% overlap) via 12-thread ONNX Runtime WASM achieving 4-12s analysis on iPhone 16 Pro (<60s SLA).',
                        tags: ['PyTorch FPN', 'GH200 BF16', 'ONNX Runtime WASM', 'QUInt8'],
                    },
                    {
                        title: 'Cross-Polarization Photometry Solving the 31% Glare Error',
                        description:
                            'Directly addressed the 2024 confusion-matrix finding (31% nonmetal misclassified as metal under mobile glare) by replacing RGB-only material classification with dual-shot polarized vs. non-polarized brightness/gloss photometry and local background gain normalization, fused with HSV saturation/value recovery.',
                        tags: ['Cross-Polarization', 'HSV Recovery', 'OpenCV'],
                    },
                    {
                        title: 'Curved Fiber Metrology via Zhang-Suen Skeletonization',
                        description:
                            'Implemented deterministic OpenCV/TypeScript metrology measuring convex-hull Feret max/min calipers, distance-transform inscribed circles, and 256-entry LUT Zhang-Suen topological thinning with spur pruning for coiled fibers across 9 Illig size bins (0-25 um to >1000 um).',
                        tags: ['Zhang-Suen LUT', 'Feret Calipers', 'VDA 19.1 / ISO 16232'],
                    },
                    {
                        title: 'Dockerized Label Studio Pre-Annotation & Optical QA (~10x Faster)',
                        description:
                            'Built Dockerized human-in-the-loop pre-annotation backends integrating SAM 2.1 Hiera-Large (BF16/TF32) brush masks and U-Net approxPolyDP polygons with programmatic Azure Blob Storage sync (~10x faster labeling), backed by 4,455-particle CV regression tests, ORB/RANSAC rotational repeatability (74.1%-79.7%), and 9-trap reference optical microscope benchmarking.',
                        tags: ['SAM 2.1 BF16', 'Label Studio', 'Azure Blob', 'ORB / RANSAC'],
                    },
                ],
            },
            takeaways: [
                'Confusion-matrix error analysis drove the biggest production win: discovering that 31% of mobile nonmetal particles were misclassified as metal under smartphone glare motivated PartikelART\'s dual-shot cross-polarization pipeline.',
                'Localization vs. classification gap: on microscope imagery, YOLOv8m kept cross-class confusion low (4.3%-6.6%) across 460 validation objects, while textured filter backgrounds drove background false positives on nonmetal debris.',
                'Small validation sets and box-derived masks expose overfitting fast: mobile YOLOv8s peaked at 0.8245 mAP@0.5 (ep 144) before dropping to 0.6653 by ep 200, and box-approximated U-Net masks oscillated wildly until replaced by pixel-accurate SAM 2.1 / brush annotations in production.',
                'Reliable VDA 19.1 metrology pairs lightweight neural segmentation (FPN, 0.8670 val Dice) with deterministic geometry (Feret calipers, Zhang-Suen skeleton length) and optical physics (cross-polarization).',
            ],
        },
    },
    {
        id: 'cine-scope',
        title: 'CineScope',
        description: 'Local-first OTT & cinema discovery app (v2.3.4) for Android and Web with a 9-model Gemini AI gateway, multi-image VLM Inbox extraction, Google Search grounding, and an on-device 3-stage For You recommender.',
        thumbnail: 'projects/cinescope/cinescope_thumb.png',
        statusBadge: 'Live Web App • Play Beta',
        externalLinks: [
            {
                label: 'Live Web App',
                url: 'https://cinescope-rho.vercel.app/tabs/discover',
                icon: 'fa-solid fa-play',
                style: 'primary',
            },
            {
                label: 'User Guide',
                url: 'https://docs-ten-pi-73.vercel.app/users/',
                icon: 'fa-solid fa-book-open',
                style: 'secondary',
            },
            {
                label: 'Privacy Policy',
                url: 'https://docs-ten-pi-73.vercel.app/users/privacy-policy',
                icon: 'fa-solid fa-shield-halved',
                style: 'secondary',
            },
        ],
        techStack: ['Google Gemini', 'TypeScript', 'Angular 21', 'Ionic', 'Capacitor', 'RxDB', 'Vercel Serverless', 'Upstash KV', 'Android'],
        rating: 5,
        category: 'Android',
        year: 2026,
        language: 'TypeScript',
        showcase: {
            tagline: 'Local-First OTT Discovery, 9-Model Gemini AI Gateway, and On-Device For You Recommender',
            versionBadge: 'v2.3.4',
            accentColor: 'crimson',
            distributionBadge: 'Android & Web · Private Source',
            distributionIcon: 'fa-solid fa-shield-halved',
            brandIcon: 'projects/cinescope/app-icon.png',
            wordmark: 'projects/cinescope/wordmark.svg',
            heroBanner: 'projects/cinescope/visuals/inbox-hero.png',
            heroPreviewScreenshot: 'projects/cinescope/screenshots/02-discover.jpg',
            liveDemoUrl: 'https://cinescope-rho.vercel.app/tabs/discover',
            liveDemoTitle: 'Try CineScope Live',
            liveDemoDescription:
                'Launch the live Angular 21 + Ionic 8 web build directly inside a mobile viewport frame, or open it in a full tab. Catalog search, streaming lookups, and Gemini queries hit the live serverless gateway while your library and Taste DNA stay locally in RxDB/IndexedDB.',
            liveDemoPrompts: [
                'Try natural-language or composer queries like "movie list that has anirudh music" or quote/trivia lookups',
                'Open the AI Inbox Import modal to paste notes or drop up to 5 poster screenshots for VLM extraction',
                'Add titles, log OLED reactions, and watch the on-device For You ranker adapt with zero login',
            ],
            overview:
                'CineScope is a closed-source Android and Web discovery platform owned end-to-end across ~22 months (20 releases to v2.3.4, 16/16 VLM Precision/Recall, and 472 tests). Built with Angular 21, Ionic 8, Capacitor 8, RxDB 16, and a hardened 10-endpoint Vercel serverless gateway, it pairs a 9-model Gemini LLM/VLM cascade and in-app AI Inbox extraction with an on-device 3-stage For You recommender covering 19 Indian/South Asian languages and regional OTT catalogs.',
            metrics: [
                {
                    value: '482 Commits',
                    label: 'v2.3.4 · 20 Releases',
                    detail: '~22 months of production ownership across Web & Play Closed Beta (versionCode 19), backed by 472 unit/integration tests and GitHub Actions CI/CD + OSV-Scanner.',
                    icon: 'fa-solid fa-code-branch',
                },
                {
                    value: '9-Model AI',
                    label: 'Resilient Gemini Gateway',
                    detail: '10-endpoint Vercel BFF (@google/genai) with health-aware text/vision cascades, Upstash KV RPD/RPM quota tracking, Google Search grounding, and Zero-LLM fallbacks.',
                    icon: 'fa-solid fa-wand-magic-sparkles',
                },
                {
                    value: '3-Stage RecSys',
                    label: 'On-Device For You Engine',
                    detail: 'Local RxDB Taste DNA (Bayesian quality damping, recency/burst decay, reactions, TV completion, genre-pair graphs) with anti-saturation caps and unreleased guards.',
                    icon: 'fa-solid fa-sliders',
                },
                {
                    value: '19 Indian Langs',
                    label: 'Regional & OTT Native',
                    detail: 'Origin-coherence catalog filtering, JioHotstar/Prime/Netflix/SonyLIV/ZEE5 availability, 4-tier Airing This Week radar, and franchise/shared-universe tracking.',
                    icon: 'fa-solid fa-tv',
                },
            ],
            screenshotsHeading: 'Inside CineScope',
            screenshots: [
                {
                    src: 'projects/cinescope/screenshots/02-discover.jpg',
                    badge: 'Discover',
                    title: 'Discover & Trending Feed',
                    caption: 'Trending spotlight, daily popular releases, and theatrical movies filtered by regional preferences.',
                },
                {
                    src: 'projects/cinescope/screenshots/01-ai-search.jpg',
                    badge: 'Gemini Search',
                    title: 'Natural-Language Search',
                    caption: 'Query by composer, vibe, or partial memory (such as "movie list that has anirudh music") resolved to catalog cards.',
                },
                {
                    src: 'projects/cinescope/screenshots/04-movie-details.jpg',
                    badge: 'Movies',
                    title: 'Movie Details & Credits',
                    caption: 'Certifications, trailers, Director/Writer/Music/Cinematography credits, cast portraits, and quick watchlist actions.',
                },
                {
                    src: 'projects/cinescope/screenshots/06-tv-details.jpg',
                    badge: 'TV & OTT',
                    title: 'TV Series & Where to Watch',
                    caption: 'Network info, season counts, creator credits, and region-aware streaming availability badges.',
                },
                {
                    src: 'projects/cinescope/screenshots/07-episode-guide.jpg',
                    badge: 'Episodes',
                    title: 'Season & Episode Guide',
                    caption: 'Episode-by-episode list with ratings, finale markers, guest stars, and writing/directing credits.',
                },
                {
                    src: 'projects/cinescope/screenshots/08-watchlist-grid.jpg',
                    badge: 'Local Library',
                    title: '4-Column Watchlist Archive',
                    caption: 'Fast local poster grid backed by RxDB and 300-bitmap RAM pinning, with multi-facet filtering and sorting.',
                },
                {
                    src: 'projects/cinescope/screenshots/09-watched-history.jpg',
                    badge: 'History',
                    title: 'Watched Log',
                    caption: 'Personal log of completed films, TV progress, and OLED reactions driving on-device Taste DNA recommendations.',
                },
            ],
            spotlightHeading: 'In-App AI Inbox & Swipe Triage',
            spotlightIntro:
                'Recommendations buried in WhatsApp notes, social reels, or poster collages are captured directly inside the AI Inbox Import modal, grounded against TMDB, and triaged into your local RxDB library in seconds.',
            spotlights: [
                {
                    src: 'projects/cinescope/visuals/multimodal-extraction.png',
                    eyebrow: 'In-App VLM Import + Graph Recovery',
                    title: 'Multi-Image VLM Extraction & Person-Credit Recovery',
                    description:
                        'Upload up to 5 poster/reel screenshots or paste up to 10,000 chars of notes in the Inbox modal. Client-side Canvas downscaling feeds @google/genai high-res structured JSON extraction (5 entity types plus non-Latin originalTitle), grounded to TMDB with Dice-bigram recovery through cast/director combined credits. Scored 16/16 (100% Precision, Recall, F1; 0 missed, 0 false positives) on a 3-image batched multi-poster grid eval fixture across 5 languages (hi, en, ta, te, ml), including native Malayalam script extraction with nested cast/director/studio hints, zero false standalone person records, and zero hallucinated release years.',
                },
                {
                    src: 'projects/cinescope/visuals/swipe-triage.png',
                    eyebrow: 'Card Stack & Reactions',
                    title: 'Swipe-to-Sort Inbox Deck',
                    description:
                        'Review queued entities with pointer swipe gestures: right for Watchlist, up for Watched, or left to Discard with instant undo, duplicate detection against local RxDB, and OLED reactions (superliked, liked, disliked) feeding local Taste DNA.',
                },
            ],
            highlightsHeading: 'Engineering Highlights',
            highlightsIntro:
                'Dual-path grounded search, 3-stage local personalization, multi-image VLM extraction, regional OTT coverage, and hardened serverless + native Android infrastructure.',
            highlights: [
                {
                    title: 'Dual-Path Smart Search & Grounding',
                    description:
                        'Routes quotes, dialogues, and trivia to live Google Search grounding (@google/genai), while translating composer, director, cast, and mood queries into grounded TMDB filmography (/person/{id}/combined_credits) and Discover plans.',
                    icon: 'fa-solid fa-magnifying-glass',
                    tags: ['Google Search Grounding', 'Gemini Planner', 'TMDB Credits'],
                },
                {
                    title: '3-Stage Hybrid "For You" Ranker',
                    description:
                        'Combines local Taste DNA (exponential recency decay, bulk-import burst dampening, TV completion/stall detection, negative genre penalties) with Gemini curated lanes, multi-seed TMDB consensus, and sub-genre leakage guards.',
                    icon: 'fa-solid fa-sliders',
                    tags: ['Bayesian Damping', 'Taste DNA', 'Zero-LLM Fallback'],
                },
                {
                    title: 'Multi-Image VLM Inbox & Graph Recovery',
                    description:
                        'Batches up to 5 screenshots with automatic sequential fallback, native-script extraction, and cast/director credit graph recovery for hard Indian/regional titles. Live 3-image multi-poster eval fixture (16 ground-truth titles across hi, en, ta, te, ml) hit 16/16 (100% P/R/F1; 5,729 total tokens) while absorbing a live 503 UNAVAILABLE spike via automatic 7-model vision cascade failover.',
                    icon: 'fa-solid fa-wand-magic-sparkles',
                    tags: ['7-Model Vision Cascade', '16/16 Eval Fixture', 'Dice Bigram Recovery'],
                },
                {
                    title: 'Indian Cinema, OTT & TV Air Radar',
                    description:
                        'Covers 19 Indian/South Asian languages with calibrated vote floors, regional OTT availability (JioHotstar, Netflix, Prime, SonyLIV, ZEE5), episode-level tracking, spoiler-safe modals, unreleased guards, and Gemini TV Release Intel.',
                    icon: 'fa-solid fa-tv',
                    tags: ['19 Indian Languages', 'OTT Providers', 'Air Radar'],
                },
                {
                    title: 'Franchise & Shared Universe Intelligence',
                    description:
                        'Links standalone films, sequels, and TV spin-offs (including Indian cinematic universes) via Levenshtein, Word Jaccard, and transliteration matching with live TMDB canon and sibling-collection verification.',
                    icon: 'fa-solid fa-layer-group',
                    tags: ['Shared Universes', 'Canon Sync', 'Transliteration'],
                },
                {
                    title: 'Hardened AI Gateway & Native Android',
                    description:
                        'Constant-time SHA-256 client auth, TOTP/HMAC admin telemetry, 3-pass TMDB path-traversal guard, SSRF-protected RSS proxy, outbound adult privacy firewall, and 3 custom Android Java plugins (Play Core In-App Updates, MediaStore Backup/Gallery).',
                    icon: 'fa-solid fa-shield-halved',
                    tags: ['TOTP Admin', 'SSRF Guard', 'Play Core 2.1'],
                },
            ],
            architectureIntro:
                'Strict separation between on-device personal state and a resilient serverless AI/metadata gateway: libraries, reactions, and Taste DNA remain in local RxDB while search, VLM extraction, and quota governance run statelessly on Vercel.',
            architecture: [
                {
                    layer: '01 · Client & Native Android',
                    title: 'Angular 21 + Ionic 8 + Custom Capacitor Plugins',
                    description:
                        'Angular 21, Ionic 8, Capacitor 8, and NgRx Signals paired with 3 custom Android Java plugins (AppUpdatePlugin Play Core 2.1, NativeBackupPlugin, NativeGalleryPlugin), layered hardware back stack, and 300-bitmap poster RAM pinning.',
                    technologies: ['Angular 21', 'Ionic 8', 'Capacitor 8', 'NgRx Signals', 'Android Java'],
                },
                {
                    layer: '02 · Local-First Storage & RecSys',
                    title: 'Versioned RxDB Store & 3-Stage For You Engine',
                    description:
                        'RxDB 16 + Dexie 4 across 4 versioned IndexedDB collections (content v1, tvProgress v2, settings v3, searchHistory v0) driving O(1) reactive signals, 3-stage For You scoring, and lossless v1 JSON backups.',
                    technologies: ['RxDB 16', 'Dexie 4', 'IndexedDB', 'Taste DNA', 'JSON Backup v1'],
                },
                {
                    layer: '03 · Resilient AI & Metadata Gateway',
                    title: '10-Endpoint Vercel Serverless BFF & KV Quota Ledger',
                    description:
                        '10 Vercel serverless endpoints (Node 22, Zod), health-aware 9-model Gemini cascade (4 text / 7 vision), Upstash KV RPD/RPM quota ledger with GCP Cloud Quotas sync, multi-layer LRU/edge caching, and TOTP admin plus SSRF/traversal guards.',
                    technologies: ['Vercel Node 22', '@google/genai', 'Upstash KV', 'Zod', 'RFC 6238 TOTP'],
                },
                {
                    layer: '04 · Quality, Security & Release CD',
                    title: 'Strict Linting, 472 Tests & Signed Play Pipeline',
                    description:
                        'Strict ESLint 9 (no-explicit-any), 472 unit/integration tests (456 Karma/Jasmine + 16 Node BE), and a 3-image/16-title multilingual VLM eval harness (verified 16/16 P/R/F1 across 5 languages with live 503 cascade failover), alongside GitHub Actions CI, Vercel API CD, signed Android APK/AAB Play Store releases (versionCode 19), and weekly OSV-Scanner SARIF audits.',
                    technologies: ['ESLint 9', '472 Tests', 'GitHub Actions', 'OSV-Scanner', 'Signed AAB'],
                },
            ],
            relatedProject: {
                id: 'cinescope-recommender-lab',
                eyebrow: 'Related Project · Open Source',
                title: 'CineScope Recommender Lab',
                description:
                    'Separate open-source Python workbench indexing 1.52M TMDB titles in a 27.35 GB SQLite (WAL/FTS5) catalog for multi-view RecSys ranking, 3D clustering, and leakage-free offline evaluation. Imports CineScope v1 JSON backups offline.',
                ctaLabel: 'Open Recommender Lab',
                icon: 'fa-solid fa-flask',
            },
            availabilityHeading: 'Availability & Source',
            availabilityNote:
                'CineScope is a closed-source product available live on Web and in Google Play Closed Beta (v2.3.4). Architecture, ranking design, and evaluation details are documented here; for full inspectable Python RecSys and data engineering code, see the companion open-source CineScope Recommender Lab repository.',
        },
    },
    {
        id: 'cinescope-recommender-lab',
        title: 'CineScope Recommender Lab',
        description:
            'Local Python media data-engineering and RecSys workbench indexing a 27.35 GB SQLite (WAL/FTS5) catalog of 1.52M enriched TMDB titles, 26.47M graph edges, 16.56M credits, 6.46M TV episodes, and 568K IMDb ratings, with leakage-free offline retrieval evaluation. Separate from CineScope\'s production app.',
        thumbnail: 'projects/cinescope-recommender-lab/cinescope-recommender-lab_thumb.jpg',
        statusBadge: 'Open Source • Research Tool',
        githubLink:
            'https://github.com/r-a-j/cinescope-stubs/tree/master/recommender-clustering',
        externalLinks: [
            {
                label: 'View Repository',
                url: 'https://github.com/r-a-j/cinescope-stubs/tree/master/recommender-clustering',
                icon: 'fa-brands fa-github',
                style: 'primary',
            },
        ],
        techStack: [
            'Python',
            'NumPy',
            'SciPy',
            'scikit-learn',
            'UMAP',
            'HDBSCAN',
            'TF-IDF/SVD',
            'SQLite (WAL/FTS5)',
            'WebGL2',
        ],
        rating: 5,
        category: 'Recommendation Systems',
        year: 2026,
        language: 'Python',
        showcase: {
            tagline:
                'Local Python media data-engineering and RecSys workbench over a 27.35 GB, 1.52M-title SQLite catalog with leakage-free offline retrieval evaluation.',
            versionBadge: 'v0.3.0',
            accentColor: 'crimson',
            distributionBadge: 'Python Local Workbench',
            distributionIcon: 'fa-brands fa-python',
            wordmark: 'projects/cinescope/wordmark.svg',
            wordmarkSuffix: 'Recommender Lab',
            heroBanner: 'projects/cinescope/visuals/inbox-hero.png',
            brandIcon: 'projects/cinescope/app-icon.png',
            demoVideo: {
                src: 'projects/cinescope-recommender-lab/demo/cluster-map-3d-demo.mp4',
                poster:
                    'projects/cinescope-recommender-lab/demo/cluster-map-demo-poster.jpg',
                heading: 'Explore the 3D Cluster Map',
                description:
                    'A 46-second capture of the interactive WebGL2 3D projection, clustering controls, and hover inspection. This video demonstrates clustering on an earlier 157K-title capture, not recommendation results.',
                duration: '0:46',
                resolution: '1040×790',
                chapters: [
                    { step: '01', label: 'Choose clustering controls' },
                    { step: '02', label: 'Explore the 3D projection' },
                    { step: '03', label: 'Inspect titles in the map' },
                ],
            },
            screenshotLayout: 'desktop',
            overview:
                'A local Python media data-engineering and RecSys workbench indexing a 27.35 GB SQLite (WAL/FTS5) catalog of 1.52M enriched TMDB titles (1.28M movies, 238.7K TV series; 545.9K ds_eligible), 26.47M graph edges, 16.56M credits, 6.46M TV episodes, 5.12M people, 568K matched IMDb ratings, and 4.58M watch-provider rows across 139 regions and 179 languages. It is explicitly separate from CineScope\'s production app and imports CineScope v1 JSON backups offline for reproducible ranking, clustering, and evaluation experiments.',
            metrics: [
                {
                    value: '1.52M Titles',
                    label: '27.3 GB SQLite WAL Catalog',
                    detail:
                        '1.28M movies, 238.7K TV series, 26.47M graph edges, 16.56M credits, 6.46M TV episodes, and 568K matched IMDb ratings from 7 daily TMDB exports.',
                    icon: 'fa-solid fa-database',
                },
                {
                    value: '6.7x NDCG@10',
                    label: 'Zero-Leakage 100K Eval',
                    detail:
                        '200-seed retrieval (graph_score = 0): 28.0% vs 5.5% HitRate@10 overall (20.2 ms p50 CPU); rescued 50-seed Indian slice from 0.0% to 12.0% HitRate@10.',
                    icon: 'fa-solid fa-chart-line',
                },
                {
                    value: '45K Indian',
                    label: '12 Languages & 139 Regions',
                    detail:
                        'langfam:indian grouping, 2x weighted Indian music composers, IMDb Bayesian rating shrinkage, and 128K+ India OTT rows (JioHotstar, Prime, Netflix, Zee5, Sony LIV).',
                    icon: 'fa-solid fa-globe',
                },
                {
                    value: '270K+ Titles',
                    label: '3D Clustering & 85 Tests',
                    detail:
                        'Latest run clustered 270,785 ds_eligible titles into 96 MiniBatchKMeans clusters (0.2411 sampled cosine silhouette) with WebGL2 GPU picking; 85/85 unittest checks passing.',
                    icon: 'fa-solid fa-cubes',
                },
            ],
            screenshotsHeading: 'Inside the Recommender Lab',
            screenshotsIntro:
                'Captured dashboard views show ingestion controls, multi-scenario ranking, and 3D clustering output. Counts in screenshots reflect the dataset snapshot at capture time.',
            screenshots: [
                {
                    src: 'projects/cinescope-recommender-lab/screenshots/ingestion-exports.png',
                    badge: 'Data pipeline',
                    title: 'Inventory Ingestion & Recovery',
                    caption:
                        'Seven TMDB exports, extraction controls, run status, integrity checks, and failed-record recovery in one dashboard view.',
                },
                {
                    src: 'projects/cinescope-recommender-lab/screenshots/recommendation-lanes.png',
                    badge: 'Recommendation ranking',
                    title: 'Themed Recommendation Lanes',
                    caption:
                        'Ranked movie and TV candidates grouped by themes, with match scores and seed-title context.',
                },
                {
                    src: 'projects/cinescope-recommender-lab/screenshots/similar-title-results.png',
                    badge: 'Item-to-item retrieval',
                    title: 'Similar Titles for a Selected Record',
                    caption:
                        'Neighbor candidates and their match explanations are shown alongside the selected title details.',
                },
                {
                    src: 'projects/cinescope-recommender-lab/demo/cluster-map-demo-poster.jpg',
                    badge: 'Clustering · Captured run',
                    title: '3D Movie & TV Projection',
                    caption:
                        'Captured visual snapshot showing ~157K titles across 96 MiniBatchKMeans clusters (the latest recorded run scaled to 270,785 ds_eligible titles at 0.2411 sampled cosine silhouette). Silhouette is a clustering diagnostic, not a ranking metric.',
                },
            ],
            highlightsHeading: 'What the Lab Does',
            highlightsIntro:
                'Every stage from daily TMDB export ingestion and SQLite query plans to feature views, taste-island reranking, and read-only offline evaluation stays transparent and reproducible.',
            highlights: [
                {
                    title: 'Resumable Ingestion & 8 Deep-Mining Pipelines',
                    description:
                        'Concurrent keep-alive HTTP workers (40 RPS pacing, global 429/503 backoff, future-canceling circuit breaker), atomic 7-export diffs, IMDb TSV sync, TV season/episode and collection mining, FTS5 search, and regex SEO-spam cleanup.',
                    icon: 'fa-solid fa-arrows-rotate',
                    tags: ['Keep-Alive Pool', '8 Miners', 'FTS5 & Spam Filter'],
                },
                {
                    title: '3-View <=108-Dim Feature Space & Composer/List Signals',
                    description:
                        'Fuses L2-normalized TF-IDF/SVD text (0.44), structured metadata + Original Music Composer (2x Indian weight) + Writer + TMDB curated-list co-occurrence (0.50), and scalar quality/velocity (0.06) in a revision-keyed LRU cache; a SQLite CROSS JOIN query-plan fix cut media_credits load by >30x.',
                    icon: 'fa-solid fa-layer-group',
                    tags: ['TF-IDF/SVD', 'Composers & Lists', 'SQLite CROSS JOIN'],
                },
                {
                    title: 'Multi-Centroid Taste Islands, Repulsion & MMR',
                    description:
                        'Imports CineScope v1 JSON backups locally, partitions watch history into K-Means taste islands, applies a negative repulsion centroid for disliked or dropped titles, and runs vectorized np.argpartition shortlisting + MMR (0.22) diversity reranking with cold-start fallback.',
                    icon: 'fa-solid fa-ranking-star',
                    tags: ['K-Means Islands', 'Negative Repulsion', 'MMR (0.22)'],
                },
                {
                    title: 'Leakage-Free Offline RecSys Benchmark (eval_offline.py)',
                    description:
                        'Strictly read-only (mode=ro) 100,144-item evaluation with graph_score = 0 and same-collection exclusion: multi_view_content_hybrid hit 0.0533 NDCG@10 (6.7x vs 0.0079 text-only), 28.0% HitRate@10 (5.1x), and 20.2 ms p50 / 29.9 ms p95 CPU latency; rescued Indian cinema (N=50) from 0.0000 to 0.0386 NDCG@10 and 7.2x Recall@20 (0.0244 vs 0.0034).',
                    icon: 'fa-solid fa-chart-line',
                    tags: ['Zero Leakage', '100K Retrieval', 'Indian Slice'],
                },
                {
                    title: 'Controlled Ablations & Indian OTT Filtering',
                    description:
                        '5-fold masked watch-history ablations (301 watched items) quantified MMR\'s trade-off (+36.2% ILD@10 for -7.9% Recall@10) and curated-list co-occurrence lift (+12.9% Recall@10, +10.2% NDCG@10), paired with 139-region flatrate OTT filtering (128,774 India provider rows).',
                    icon: 'fa-solid fa-sliders',
                    tags: ['+36.2% ILD@10', '+12.9% Recall@10', '139-Region OTT'],
                },
                {
                    title: 'Scale-Adaptive 3D Clustering & Integrity Diagnostics',
                    description:
                        'Auto-switches from HDBSCAN + UMAP (<=30K) to MiniBatchKMeans + TruncatedSVD (270K+ titles) feeding a raw WebGL2 (#version 300 es) 3D point cloud, backed by shallow/deep SQLite integrity audits and 85/85 passing unittest cases.',
                    icon: 'fa-solid fa-diagram-project',
                    tags: ['HDBSCAN / UMAP', 'WebGL2 3D', '85/85 Tests'],
                },
            ],
            architectureIntro:
                'A four-layer local Python architecture keeping ingestion state, SQLite storage, in-memory multi-view retrieval, and WebGL2 visualization cleanly separated and auditable.',
            architecture: [
                {
                    layer: '01 · Concurrent Ingestion & Deep Mining',
                    title: '7 Daily Exports & Keep-Alive Workers',
                    description:
                        '7 daily TMDB exports + keep-alive ThreadPoolExecutor workers (tmdb_ingest.py, deep_mining.py), IMDb ratings sync, TV seasons/collections mining, atomic export diffs, and circuit-breaker recovery.',
                    technologies: ['TMDB Exports', 'Keep-Alive Pool', 'IMDb TSV', 'Circuit Breaker'],
                },
                {
                    layer: '02 · 27.3 GB SQLite WAL & FTS5 Store',
                    title: '59-Table Normalized Catalog & Revision Cache',
                    description:
                        '59-table normalized schema (catalog_store.py) with WAL mode, 1 GB mmap, CROSS JOIN index-driven feature loaders, zlib raw payloads, FTS5 search, O(1) row/revision triggers, and local CineScope v1 import.',
                    technologies: ['SQLite WAL', 'FTS5', 'zlib BLOBs', 'CROSS JOIN'],
                },
                {
                    layer: '03 · Multi-View RecSys & Offline Eval',
                    title: 'SVD/TF-IDF Retrieval, MMR & Read-Only Eval',
                    description:
                        'In-memory float32 SVD + SciPy CSR TF-IDF (clustering.py, recommender.py, eval_offline.py), composer/writer and curated-list signals, np.argpartition shortlisting, K-Means taste islands, negative repulsion, MMR reranking, and read-only Recall@K/NDCG@K/ILD@K benchmarking.',
                    technologies: ['NumPy / SciPy', 'TF-IDF/SVD', 'MMR', 'eval_offline.py'],
                },
                {
                    layer: '04 · Local Threading Server & WebGL2 UI',
                    title: 'Stdlib HTTP API & GPU-Picked 3D Galaxy',
                    description:
                        'Stdlib ThreadingHTTPServer (dashboard.py) with 20+ localhost/Origin-guarded gzip JSON endpoints, modular vanilla JS UI, and raw WebGL2 3D galaxy with GPU color-ID picking.',
                    technologies: ['ThreadingHTTPServer', 'Gzip JSON', 'Vanilla JS', 'WebGL2'],
                },
            ],
            relatedProject: {
                id: 'cine-scope',
                eyebrow: 'Related Project · Live Web & Play Beta',
                title: 'CineScope',
                description:
                    'Android and Web OTT discovery app (v2.3.4) with a 9-model Gemini AI gateway, multi-image VLM Inbox extraction, and local RxDB watchlists. Its v1 JSON backups can be imported here.',
                ctaLabel: 'Open CineScope',
                icon: 'fa-solid fa-film',
            },
            availabilityHeading: 'Scope & Local Setup',
            availabilityIcon: 'fa-solid fa-flask',
            availabilityNote:
                'Runs locally on Python 3.11+ (CPU-only, stdlib + numpy/scipy/scikit-learn/umap-learn, 85/85 unit tests passing) with a TMDB read key. Scope boundaries: exact in-memory NumPy/CSR retrieval (no dense neural embeddings or vector DB), no LLM/VLM calls, no production serving API, and no online A/B testing; offline ranking metrics come from read-only eval_offline.py runs.',
        },
    },
    {
        id: 'kosh',
        title: 'Kosh (कोश)',
        description: 'Offline-first Android AI knowledge vault running local multimodal LLMs on-device via Google LiteRT-LM (Qualcomm NPU/GPU/CPU), backed by AES-256-GCM sealed vaults, BIP39 recovery, and local SQLite FTS4 document RAG.',
        thumbnail: 'projects/kosh/kosh_thumb.webp',
        statusBadge: 'Open Source • Android',
        githubLink: 'https://github.com/r-a-j/kosh',
        githubReadmeUrl: 'https://raw.githubusercontent.com/r-a-j/kosh/refs/heads/main/README.md',
        externalLinks: [
            {
                label: 'View on GitHub',
                url: 'https://github.com/r-a-j/kosh',
                icon: 'fa-brands fa-github',
                style: 'primary',
            },
            {
                label: 'Architecture Docs',
                url: 'https://github.com/r-a-j/kosh/blob/main/docs/architecture.md',
                icon: 'fa-solid fa-diagram-project',
                style: 'secondary',
            },
            {
                label: 'Privacy Policy',
                url: 'https://github.com/r-a-j/kosh/blob/main/PRIVACY_POLICY.md',
                icon: 'fa-solid fa-shield-halved',
                style: 'secondary',
            },
        ],
        techStack: ['Android', 'Kotlin', 'Jetpack Compose', 'LiteRT-LM 0.20', 'Qualcomm QNN NPU', 'SQLite FTS4', 'AES-256-GCM', 'BIP39'],
        rating: 5,
        category: 'Android',
        year: 2026,
        language: 'Kotlin',
        showcase: {
            tagline: 'Offline-First On-Device AI Vault & Multimodal Local Assistant for Android',
            versionBadge: 'v2.1.0',
            accentColor: 'indigo',
            distributionBadge: 'Kotlin & LiteRT-LM',
            distributionIcon: 'fa-brands fa-android',
            brandIcon: 'projects/kosh/app-icon.svg',
            wordmark: 'projects/kosh/wordmark.svg',
            wordmarkSuffix: 'कोश',
            heroBanner: 'projects/kosh/visuals/vault-hero.webp',
            heroPreviewScreenshot: 'projects/kosh/screenshots/01-obsidian-vault.webp',
            overview:
                'Kosh (meaning Vault or Treasury in Sanskrit and Hindi) is a private, offline-first Android AI assistant built in native Kotlin and Jetpack Compose. Powered by LiteRT-LM 0.20, it runs quantized multimodal LLMs directly on Qualcomm Hexagon NPU, mobile GPU, and CPU silicon with automatic backend fallback, resumable Hugging Face core downloads, offline image understanding, native ThinkingConfig modes, local SQLite FTS4 document RAG, and AES-256-GCM sealed vaults.',
            metrics: [
                {
                    value: 'LiteRT-LM 0.20',
                    label: 'On-Device NPU/GPU & Vision',
                    detail: 'Runs quantized .litertlm cores (Gemma 4 E4B/E2B NPU, Qwen 3/2.5) with native ThinkingConfig, offline image input, and real telemetry (decode t/s, process CPU load, PSS RAM).',
                    icon: 'fa-solid fa-microchip',
                },
                {
                    value: 'AES-256-GCM',
                    label: 'Sealed Vaults & BIP39',
                    detail: 'Per-session at-rest encryption via Android Keystore, PBKDF2 key derivation, explicit RAM key zeroing, and 12-word BIP39 recovery.',
                    icon: 'fa-solid fa-vault',
                },
                {
                    value: 'SQLite FTS4',
                    label: 'Local Document RAG',
                    detail: 'Extracts and chunks PDFs, Markdown, and text files on-device with stop-word fallback retrieval and clickable inline source citations.',
                    icon: 'fa-solid fa-file-lines',
                },
                {
                    value: 'Zero Cloud',
                    label: 'No Accounts or Telemetry',
                    detail: 'Zero analytics or mandatory servers. Supports RAM-only temporary sessions, FLAG_SECURE screenshot controls, and encrypted .kosh backups.',
                    icon: 'fa-solid fa-user-shield',
                },
            ],
            screenshotsHeading: 'Inside the Vault',
            screenshotsIntro:
                'Screens captured directly from Kosh v2.0 on Android across Obsidian, Aero Glass, and Sand themes. Select any screen to inspect full-resolution detail.',
            screenshots: [
                {
                    src: 'projects/kosh/screenshots/01-obsidian-vault.webp',
                    badge: 'Obsidian Theme',
                    title: 'Personal Vault Dashboard',
                    caption: 'OLED Obsidian home hub featuring the Personal Journal Vault, AES-GCM seal status, Secure Document Library, and color-tagged conversations.',
                },
                {
                    src: 'projects/kosh/screenshots/02-live-chat-hud.webp',
                    badge: 'Live GPU HUD',
                    title: 'On-Device Streaming & Telemetry',
                    caption: 'Real-time token streaming from Gemma-4-E2B paired with the live Performance HUD (GPU backend, 34.5 t/s decode, 55% core load, 2.41 GB RAM).',
                },
                {
                    src: 'projects/kosh/screenshots/03-temporary-session.webp',
                    badge: 'RAM-Only',
                    title: 'Temporary Incognito Session',
                    caption: 'Ephemeral offline sessions held strictly in volatile RAM with Fast, Balanced, and Deep Think reasoning toggles that vanish on exit.',
                },
                {
                    src: 'projects/kosh/screenshots/04-model-hub.webp',
                    badge: 'Model Hub',
                    title: 'LiteRT Benchmark Catalog',
                    caption: 'Browse curated on-device models (Gemma-4-E2B, Qwen2.5-1.5B, Gemma3-1B, Gemma-3n-E2B) with target silicon and prefill/decode matrix specs.',
                },
                {
                    src: 'projects/kosh/screenshots/05-find-fit-guide.webp',
                    badge: 'Find Your Fit',
                    title: 'RAM & Hardware Model Advisor',
                    caption: 'Matches phone RAM tiers and assistant workloads (speed, coding/math, or low-RAM devices) to safe local weight downloads.',
                },
                {
                    src: 'projects/kosh/screenshots/06-settings-security.webp',
                    badge: 'Security & Data',
                    title: 'Vault Lock, Backup & HUD Controls',
                    caption: 'Configure Obsidian, Aero, or Sand themes, toggle the Performance HUD, enable startup biometrics, manage FLAG_SECURE, and export .kosh vaults.',
                },
                {
                    src: 'projects/kosh/screenshots/07-aero-theme.webp',
                    badge: 'Aero Glass',
                    title: 'Teal Aurora Dark Theme',
                    caption: 'Deep navy glassmorphic theme accented in Teal Aurora (#14B8A6) and Sky Blue for low-glare reading sessions.',
                },
                {
                    src: 'projects/kosh/screenshots/08-sand-theme.webp',
                    badge: 'Sand Warm',
                    title: 'Minimalist Light Theme',
                    caption: 'Warm parchment surface (#FAF9F6) with Clay Terracotta (#C2410C) accents designed for daytime journaling and long-form document review.',
                },
            ],
            spotlightHeading: 'Local Neural Core & Cryptographic Vault Security',
            spotlightIntro:
                'Most AI assistants stream private journals, contracts, and code to external servers. Kosh keeps both neural inference and encrypted knowledge storage strictly inside your Android device.',
            spotlights: [
                {
                    src: 'projects/kosh/visuals/neural-core-rag.webp',
                    eyebrow: 'Google LiteRT + SQLite FTS4',
                    title: 'Hardware-Accelerated Inference & Offline Document RAG',
                    description:
                        'Runs quantized .litertlm weights directly on Qualcomm Hexagon NPU, mobile GPU, or CPU while PDFBox-Android and SQLite FTS4 chunk, index, and cite local PDFs and notes with zero network calls.',
                },
                {
                    src: 'projects/kosh/visuals/sealed-vault-security.webp',
                    eyebrow: 'AES-256-GCM + Android Keystore',
                    title: 'Sealed Vaults, BIP39 Recovery & Atomic .kosh Backups',
                    description:
                        'Lock individual threads or the entire app behind biometrics and PBKDF2-derived AES-256-GCM keys, erase active keys from RAM via DestroyableSecretKey, recover via 12-word BIP39 phrases, and verify backup AEAD tags atomically.',
                },
            ],
            highlightsHeading: 'What Kosh Does',
            highlightsIntro:
                'On-device LiteRT-LM inference with vision, resumable Hugging Face core management, AES-256-GCM sealed vaults, offline SQLite FTS4 RAG, and a multi-theme Jetpack Compose UI.',
            highlights: [
                {
                    title: '1-Tap AI Cores Hub & Resumable HF Downloader',
                    description:
                        'Detects device SoC, RAM, and storage to recommend matching cores (such as Gemma 4 E4B/E2B for SM8750 NPU), downloads via HTTP Range pause/resume, auto-falls back across NPU -> GPU -> CPU, and supports 1-tap top-bar core switching.',
                    icon: 'fa-solid fa-brain',
                    tags: ['LiteRT-LM 0.20', 'Qualcomm QNN', 'HTTP Range'],
                },
                {
                    title: 'Offline Vision & Native ThinkingConfig Modes',
                    description:
                        'Attach photos offline via PickVisualMedia (Content.ImageFile) alongside PDF/Markdown files, with Fast, Balanced, and Deep Think modes wired to native ThinkingConfig token budgets and per-mode SamplerConfig.',
                    icon: 'fa-solid fa-eye',
                    tags: ['Multimodal Vision', 'ThinkingConfig', 'SamplerConfig'],
                },
                {
                    title: 'Sealed Vaults, Biometrics & BIP39',
                    description:
                        'Encrypt individual chat sessions and attached documents at rest with AES-256-GCM, enforce biometric verification before locking, and recover keys offline using a 12-word BIP39 mnemonic.',
                    icon: 'fa-solid fa-lock',
                    tags: ['AES-256-GCM', 'PBKDF2', 'BIP39', 'Keystore'],
                },
                {
                    title: 'Power Chat UX, KaTeX & Hands-Free Voice',
                    description:
                        'Unified floating composer with Regenerate, Retry in Deep Think, long-press Edit & Resend, offline KaTeX math rendering, real OS/engine telemetry HUD, and optional Hands-Free TTS voice replies.',
                    icon: 'fa-solid fa-square-root-variable',
                    tags: ['Jetpack Compose', 'Offline KaTeX', 'Hands-Free TTS'],
                },
                {
                    title: 'Offline Device Skills & Optional Web Search',
                    description:
                        'Multi-turn AgentLoopExecutor with native Calendar, Flashlight, Volume, Timer/Alarm, Device Status, and coarse Location skills, plus optional OkHttp/Jsoup live web search.',
                    icon: 'fa-solid fa-wand-magic-sparkles',
                    tags: ['ReAct Loop', 'Device Skills', 'Jsoup / OkHttp'],
                },
                {
                    title: 'Three Themes, Incognito & Streaming .kosh Backups',
                    description:
                        'Switch between Obsidian, Aero Glass, and Sand themes, run RAM-only temporary sessions, control FLAG_SECURE screenshots, and export 64 KB chunked AES-GCM .kosh backups.',
                    icon: 'fa-solid fa-palette',
                    tags: ['Obsidian / Aero / Sand', 'FLAG_SECURE', '.kosh Backup'],
                },
            ],
            architectureIntro:
                'Modular Kotlin architecture separating Domain use cases, serialized LiteRT-LM JNI delegates, SQLite v8 FTS4 storage, and declarative Jetpack Compose UI.',
            architecture: [
                {
                    layer: '01 · UI & Rendering',
                    title: 'Unified Composer, Quick Core Switcher & KaTeX',
                    description:
                        'Reactive StateFlow UI featuring a floating 2-row composer, 1-tap Top Bar core switcher, Regenerate/Edit flows, collapsible Thinking cards, bundled offline KaTeX math, and three native themes.',
                    technologies: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Offline KaTeX'],
                },
                {
                    layer: '02 · Neural Core',
                    title: 'LiteRT-LM 0.20, Vision & Qualcomm NPU Dispatch',
                    description:
                        'Single-thread Mutex-serialized LiteRTModelProvider using litertlm-android 0.20.1 and litert-npu-runtime-qualcomm 2.4.1 with ThinkingConfig, visionBackend fallback, NPU -> GPU -> CPU auto-fallback, and real BenchmarkInfo + OS telemetry.',
                    technologies: ['LiteRT-LM 0.20.1', 'Qualcomm QNN', 'ThinkingConfig', 'Coroutines Flow'],
                },
                {
                    layer: '03 · Storage & RAG',
                    title: 'SQLite v8 Vault, FTS4 Index & Streaming Backups',
                    description:
                        'Relational SQLite schema with foreign-key cascades, corruption self-healing handler, FTS4 triggers over PDFBox text chunks, message-level edit/regenerate cleanup, and 64 KB streaming .kosh backups.',
                    technologies: ['SQLite v8', 'FTS4 Triggers', 'PDFBox-Android', 'HTTP Range'],
                },
                {
                    layer: '04 · Security & Agents',
                    title: 'AES-256-GCM Vaults & Native Device Skills',
                    description:
                        'Per-session ciphertexts backed by Android Keystore, DestroyableSecretKey memory zeroing, atomic AEAD backup verification, BIP39 recovery, and bounded 5-turn ReAct tool execution (Calendar, Timer/Alarm, Device Status, Location).',
                    technologies: ['AES-256-GCM', 'BIP39', 'BiometricPrompt', 'AgentLoopExecutor'],
                },
            ],
            availabilityHeading: 'Open Source & Privacy',
            availabilityIcon: 'fa-solid fa-shield-halved',
            availabilityNote:
                'No telemetry, no analytics, and no mandatory cloud servers. Kosh v2.1 is open-source on GitHub with architectural documentation, NPU optimization guides, and a transparent zero-collection privacy policy.',
        },
    },
    {
        id: 'social-scope',
        title: 'Social Scope',
        description: 'Product photography studio and multi-marketplace listing tool for sellers on Amazon, Shopify, eBay, and Etsy, with local RxDB storage and CSV export.',
        thumbnail: 'projects/socialscope/socialscope_thumb.webp',
        statusBadge: 'Open Source • Demo Video',
        githubLink: 'https://github.com/r-a-j/socialscope',
        githubReadmeUrl: 'https://raw.githubusercontent.com/r-a-j/socialscope/refs/heads/main/README.md',
        externalLinks: [
            {
                label: 'View on GitHub',
                url: 'https://github.com/r-a-j/socialscope',
                icon: 'fa-brands fa-github',
                style: 'primary',
            },
        ],
        techStack: ['Angular', 'Ionic', 'Capacitor', 'RxDB', 'Python', 'FastAPI', 'Google Gemini', 'ComfyUI', 'ONNX Runtime'],
        rating: 5,
        category: 'Web App',
        year: 2026,
        language: 'TypeScript',
        showcase: {
            tagline: 'From a single product photo to marketplace images and channel-ready listings.',
            versionBadge: 'v2.0.0',
            accentColor: 'amber',
            distributionBadge: 'Angular & FastAPI',
            distributionIcon: 'fa-solid fa-globe',
            brandIcon: 'projects/socialscope/app-icon.svg',
            wordmark: 'projects/socialscope/wordmark.svg',
            heroBanner: 'projects/socialscope/visuals/studio-hero.webp',
            overview:
                'Listing an item online usually means cleaning up a phone photo in one tool, making social graphics in another, and re-entering titles, SKUs, prices, and required attributes for each store. Social Scope puts that into one workflow: upload a photo and a short note, generate a white-background catalog shot or styled scene, review missing marketplace fields, and export a CSV.',
            metrics: [
                {
                    value: '4 Stores',
                    label: 'Marketplace Validators',
                    detail: 'Checks required attributes, title limits, and tag rules for Amazon, Shopify, eBay, and Etsy from one product record.',
                    icon: 'fa-solid fa-store',
                },
                {
                    value: '1200×1200',
                    label: 'Catalog & Scene Photos',
                    detail: 'Generates white-background main photos and styled product shots, with automated checks for framing and visual defects.',
                    icon: 'fa-solid fa-camera-retro',
                },
                {
                    value: 'RxDB + Dexie',
                    label: 'Local Product Library',
                    detail: 'Stores products, generated photos, ad layouts, and listing edits in IndexedDB so work stays organized across sessions.',
                    icon: 'fa-solid fa-database',
                },
                {
                    value: 'GPU + Cloud',
                    label: 'Hybrid Image Routing',
                    detail: 'Runs FLUX.1-Kontext locally on an 8 GB GPU during development and switches to cloud image generation in production.',
                    icon: 'fa-solid fa-microchip',
                },
            ],
            demoVideo: {
                src: 'projects/socialscope/demo/ebay-walkthrough.mp4',
                poster: 'projects/socialscope/demo/ebay-poster.webp',
                heading: 'Walkthrough: Listing a Pair of Sandals on eBay',
                description:
                    'Screen recording of the v2 app taking a floor photo of Bata sandals through white-background rendering, a styled ad card, eBay field validation, and CSV export.',
                duration: '1:03',
                resolution: '1280×720 HD',
                chapters: [
                    { step: '01', label: 'Upload photo & note' },
                    { step: '02', label: 'White background shot' },
                    { step: '03', label: 'Styled scene & ad card' },
                    { step: '04', label: 'eBay check & CSV export' },
                ],
            },
            screenshotLayout: 'desktop',
            screenshotsHeading: 'Inside the Studio',
            screenshotsIntro:
                'Six screens from the eBay walkthrough. Click any image to view full size.',
            screenshots: [
                {
                    src: 'projects/socialscope/screenshots/01-upload.webp',
                    badge: 'Step 1',
                    title: 'Add a Product',
                    caption: 'Upload a product photo, an optional style reference, and a short note. Uploads are screened locally before leaving the browser.',
                },
                {
                    src: 'projects/socialscope/screenshots/02-white-hero.webp',
                    badge: 'Step 2',
                    title: 'White Background Photo',
                    caption: 'Replaces the floor background with white (#FFFFFF), keeps the stitching and Bata label intact, and checks resolution and framing.',
                },
                {
                    src: 'projects/socialscope/screenshots/03-lifestyle-ad.webp',
                    badge: 'Step 3',
                    title: 'Styled Scene & Ad Layout',
                    caption: 'Places the sandals on warm stone with editable headline, subtext, button copy, and brand colors, then exports a PNG.',
                },
                {
                    src: 'projects/socialscope/screenshots/04-ebay-review.webp',
                    badge: 'Step 4',
                    title: 'eBay Listing Check',
                    caption: 'Checks eBay’s 80-character title limit and item specifics, flagging missing SKU and price fields with suggested values.',
                },
                {
                    src: 'projects/socialscope/screenshots/05-ebay-ready.webp',
                    badge: 'Step 5',
                    title: '100% Ready & CSV Export',
                    caption: 'Filling the missing fields brings eBay to 7/7 required attributes alongside Amazon, Shopify, and Etsy scores.',
                },
                {
                    src: 'projects/socialscope/screenshots/06-library.webp',
                    badge: 'Step 6',
                    title: 'Saved Products Library',
                    caption: 'Products keep their main photo, generated shots, overlay settings, and listing state locally when switching between items.',
                },
            ],
            spotlightHeading: 'Before & After',
            spotlightIntro:
                'Input photo alongside the generated catalog shot, styled scene, and listing flow.',
            spotlights: [
                {
                    src: 'projects/socialscope/visuals/before-after-showcase.webp',
                    eyebrow: 'Bata Sandals · eBay Example',
                    title: 'Phone Photo to White Catalog Shot & Styled Scene',
                    description:
                        'Input photos go through orientation and edge sharpening before 18-step FLUX.1-Kontext relighting. A follow-up vision check catches stray artifacts and retries automatically when needed.',
                },
                {
                    src: 'projects/socialscope/visuals/marketplace-pipeline.webp',
                    eyebrow: 'Listing Pipeline',
                    title: 'One Product Record Across Four Stores',
                    description:
                        'Extracts structured fields from a photo or authorized Instagram Business post, scores required attributes for Amazon, Shopify, eBay, and Etsy, and outputs seller CSV rows and JSON.',
                },
            ],
            highlightsHeading: 'What Social Scope Does',
            highlightsIntro:
                'Built as a three-step workflow: Products, Studio, and Listings.',
            highlights: [
                {
                    title: 'Products -> Studio -> Listings Flow',
                    description:
                        'A top context bar shows the active product, lets you switch between saved items, and moves directly from photos to listings.',
                    icon: 'fa-solid fa-route',
                    tags: ['Products Library', 'Product Switcher', 'Step Navigation'],
                },
                {
                    title: 'White Background & Scene Rendering',
                    description:
                        'Generates white-background main photos and styled scenes without flat sticker cutouts, matching scene lighting and ground shadows.',
                    icon: 'fa-solid fa-wand-magic-sparkles',
                    tags: ['FLUX.1-Kontext', 'Vision QA', '1200×1200 #FFFFFF'],
                },
                {
                    title: 'Editable Ad Cards & PNG Export',
                    description:
                        'Choose Split Card, Top Band, Bottom Overlay, or Clean Photo, adjust copy and brand colors, and download the finished PNG.',
                    icon: 'fa-solid fa-palette',
                    tags: ['Split Card', 'Brand Colors', 'Canvas PNG'],
                },
                {
                    title: 'Multi-Channel Validation & Export',
                    description:
                        'Checks Amazon catalog fields, Shopify storefront data, eBay 80-character titles and item specifics, and Etsy 13-tag limits, then exports CSV or JSON.',
                    icon: 'fa-solid fa-list-check',
                    tags: ['eBay CSV', 'Amazon', 'Shopify', 'Etsy'],
                },
                {
                    title: 'Local-First RxDB Database',
                    description:
                        'Separates products, generated studio shots, and brand settings into indexed Dexie tables so switching products or refreshing never loses edits.',
                    icon: 'fa-solid fa-layer-group',
                    tags: ['RxDB 17', 'Dexie', 'NgRx SignalStore'],
                },
                {
                    title: 'On-Device Upload Screening',
                    description:
                        'Runs a MobileNetV2 ONNX classifier in a Web Worker before upload, backed by magic-byte and SSRF validation on the API.',
                    icon: 'fa-solid fa-user-shield',
                    tags: ['onnxruntime-web', 'Web Worker', 'FastAPI'],
                },
            ],
            architectureIntro:
                'Split into an Angular/Ionic client, a Python FastAPI backend, four marketplace validators, and swappable local or cloud image workers.',
            architecture: [
                {
                    layer: '01 · Client',
                    title: 'Angular 22 + Ionic 9 + Capacitor 8',
                    description:
                        'Web and mobile app with NgRx SignalStore, RxDB 17 IndexedDB tables (products, studio_assets, settings), client-side image resizing, and an ONNX Web Worker.',
                    technologies: ['Angular 22', 'Ionic 9', 'Capacitor 8', 'RxDB 17', 'NgRx SignalStore'],
                },
                {
                    layer: '02 · Backend API',
                    title: 'Python 3.13 FastAPI',
                    description:
                        'Handles product extraction, prompt formatting, vision quality checks, Meta Instagram webhook verification, and live Server-Sent Events progress updates.',
                    technologies: ['Python 3.13', 'FastAPI', 'Pydantic v2', 'google-genai', 'SSE'],
                },
                {
                    layer: '03 · Marketplace Rules',
                    title: 'Four Channel Validators',
                    description:
                        'Validates required fields, length limits, and item specifics, generates SKU and price suggestions, and formats CSV and JSON exports.',
                    technologies: ['Amazon', 'Shopify', 'eBay', 'Etsy', 'JSON Schema'],
                },
                {
                    layer: '04 · Image Rendering',
                    title: 'Local ComfyUI (FLUX.1-Kontext) & Cloud Gemini',
                    description:
                        'Uses headless ComfyUI with FLUX.1-Kontext-dev GGUF and CPU-offloaded T5-FP8 on local 8 GB GPUs, or falls back to cloud Gemini rendering when deployed.',
                    technologies: ['FLUX.1-Kontext GGUF', 'ComfyUI API', 'Gemini Image', 'Pillow'],
                },
            ],
            availabilityHeading: 'Open Source & Stack',
            availabilityIcon: 'fa-brands fa-github',
            availabilityNote:
                'Social Scope is open-source on GitHub with the Angular/Ionic client, Python FastAPI backend, and four marketplace validators. The walkthrough video and screens above are captured directly from the v2 build.',
        },
    },
    {
        id: 'applied-bayesian-data-analysis',
        title: 'Bayesian Hierarchical Modeling of Arctic Sea Ice',
        description: 'Spatio-temporal Bayesian modeling of NSIDC Arctic sea ice extent across 14 regions (1979–2023), comparing No-AR and AR(1) hierarchical models in Stan/brms with LOO-CV and prior sensitivity checks.',
        thumbnail: 'projects/applied-bayesian-data-analysis/applied-bayesian-data-analysis_thumb.webp',
        githubLink: 'https://github.com/r-a-j/Applied-Bayesian-Data-Analysis',
        githubReadmeUrl: 'https://raw.githubusercontent.com/r-a-j/Applied-Bayesian-Data-Analysis/refs/heads/main/README.md',
        techStack: ['R', 'Stan', 'brms', 'Python', 'LOO-CV', 'bayesplot', 'ggplot2', 'data.table'],
        rating: 5,
        category: 'Bayesian Statistics',
        year: 2025,
        language: 'R',
        caseStudy: {
            context: 'TU Dortmund · Applied Bayesian Data Analysis',
            role: 'Team of 2 · Prof. Paul Bürkner & Prof. Katja Ickstadt',
            subtitle:
                'Modeling 45 years of NSIDC satellite sea ice measurements across 14 Arctic subregions in Stan and brms to separate long-term decline from regional baselines and year-to-year persistence.',
            metrics: [
                {
                    value: '+73.3 ELPD',
                    label: 'AR(1) vs. No-AR (LOO-CV)',
                    detail: 'SE = 27.6 (> 2.65 SE), showing strong predictive improvement when modeling year-to-year residual autocorrelation.',
                },
                {
                    value: 'φ = 0.58',
                    label: 'Lag-1 Persistence',
                    detail: '95% credible interval [0.50, 0.66], confirming that sea ice anomalies persist strongly across consecutive years.',
                },
                {
                    value: '14 Regions',
                    label: 'NSIDC Satellite Record',
                    detail: '28 regional CSV files (1979–2023) merged in Python and modeled as annual log sea ice extent across the Arctic.',
                },
                {
                    value: 'R-hat = 1.00',
                    label: 'Clean MCMC Convergence',
                    detail: '2 HMC chains × 4,000 iterations (ESS 900–2,200), validated across two prior sets with zero post-warmup divergences.',
                },
            ],
            problem:
                'Arctic sea ice extent is a core indicator of climate change, but collapsing satellite measurements into a single global trend masks stark regional differences. The Central Arctic stays heavily ice-covered while the Barents and Kara Seas are declining steeply, and ice extent in one year carries over into the next. Treating regions as independent or ignoring temporal autocorrelation produces overconfident intervals and weaker out-of-sample predictions.',
            ownership:
                'Completed as a two-person M.Sc. Data Science project (with Harsh Rana) in Prof. Paul Bürkner (creator of brms) and Prof. Katja Ickstadt\'s Applied Bayesian Data Analysis course at TU Dortmund. I built the Python/pandas ETL script merging all 28 raw NSIDC regional CSVs into a unified dataset, led the exploratory data analysis and ggplot2 diagnostics in R, implemented the brms/Stan No-AR vs. AR(1) and prior sensitivity scripts, and ran the PSIS-LOO model comparison and convergence checks.',
            approachHeading: 'Data Pipeline, Hierarchical Models & Validation',
            approach: [
                {
                    label: '01 · Data Pipeline & EDA',
                    title: '28 NSIDC CSVs to Log Annual Extent',
                    description:
                        'Merged 28 NSIDC Sea Ice Index v3.0 files (14 regions, area and extent) in Python/pandas. Filtered to sea ice extent (>= 15% ice concentration), aggregated monthly records into annual regional means in R (data.table), and applied a natural log transform to handle strong right skew.',
                },
                {
                    label: '02 · Hierarchical Stan / brms Models',
                    title: 'Baseline No-AR vs. AR(1) Residuals',
                    description:
                        'Fit two Gaussian hierarchical models on log(Sea Ice Extent) with region-specific random intercepts (1 | Region) and a global time slope: an independent-residuals baseline (No-AR) and a lag-1 autoregressive model cor_ar(~ Year | Region, p = 1) capturing temporal persistence.',
                },
                {
                    label: '03 · Diagnostics & Prior Sensitivity',
                    title: 'LOO-CV, PPC & Alternative Priors',
                    description:
                        'Assigned explicit proper priors to every parameter and refit both models with narrower alternative priors to test sensitivity. Verified HMC mixing via R-hat, ESS, and trace plots, checked distributional fit with posterior predictive density overlays (bayesplot), and compared predictive accuracy via PSIS-LOO.',
                },
            ],
            resultsTable: {
                title: 'Posterior Estimates, Convergence & LOO-CV Comparison',
                subtitle:
                    'Fit in brms/Stan using 2 HMC chains × 4,000 iterations (2,000 warmup, adapt_delta = 0.99, max_treedepth = 15).',
                columns: ['Model Specification', 'Time Slope β1 (95% CI)', 'AR(1) φ (95% CI)', 'Residual σ', 'R-hat / Min ESS', 'LOO ELPD Diff (SE)'],
                rows: [
                    {
                        cells: ['Hierarchical AR(1) (Default Priors)', '-0.05 [-0.07, -0.03]', '0.58 [0.50, 0.66]', '0.14', '1.00 / 1,200', '0.0 (Best)'],
                        highlight: true,
                    },
                    {
                        cells: ['Hierarchical No-AR (Default Priors)', '-0.01 [-0.01, -0.01]', 'None (0)', '0.16', '1.00 / 900', '-73.3 (SE 27.6)'],
                    },
                    {
                        cells: ['Alternative Narrower Priors Check', 'Minimal shift', 'Minimal shift', 'Unchanged', '1.00 / Stable', 'Identical ranking'],
                    },
                ],
                footnote:
                    'Default priors: Intercept N(0, 5), Slope N(0, 2), sigma & sd Exponential(0.1), AR phi N(0, 0.5). Alternative priors: Intercept N(0, 3), Slope N(0, 1), sigma & sd Exponential(0.2), AR phi N(0, 0.3). Because Year entered uncentered, parameter scales differ between No-AR and AR(1), so model selection focused on out-of-sample LOO predictive density.',
            },
            figuresHeading: 'Exploratory Plots & Bayesian Diagnostics',
            figuresIntro:
                'Direct ggplot2 and bayesplot figures generated from the R/Stan repository scripts. Click any plot to inspect full resolution.',
            figures: [
                {
                    src: 'projects/applied-bayesian-data-analysis/overall-sea-ice-trend.webp',
                    badge: 'NSIDC · Time Series',
                    title: 'Overall Mean Arctic Sea Ice Extent (1979–2023)',
                    caption:
                        'Aggregated regional mean sea ice extent drops sharply after 2000 (from ~900,000 km² in 1979 to ~720,000–760,000 km² post-2015) alongside noticeable interannual swings.',
                    surface: 'light',
                },
                {
                    src: 'projects/applied-bayesian-data-analysis/regional-trends-facets.webp',
                    badge: '14 Arctic Regions',
                    title: 'Regional Trajectories on Log Scale',
                    caption:
                        'Faceted trends show steep declines in the Barents and Kara Seas, relative stability in the Central Arctic and Canadian Archipelago, and high volatility in Bering and St. Lawrence.',
                    surface: 'light',
                },
                {
                    src: 'projects/applied-bayesian-data-analysis/regional-correlation-matrix.webp',
                    badge: 'Spatial Clustering',
                    title: 'Pairwise Correlation Matrix Across Regions',
                    caption:
                        'Barents, Kara, Laptev, and East Siberian seas move closely together (r > 0.7), while Bering correlates weakly (r = 0.1 to 0.3) with most other regions.',
                    surface: 'light',
                },
                {
                    src: 'projects/applied-bayesian-data-analysis/regional-boxplots.webp',
                    badge: 'Hierarchical Motivation',
                    title: 'Sea Ice Extent Distribution by Region',
                    caption:
                        'Large baseline spread across regions (Central Arctic above 3M km² versus Bering and St. Lawrence near the bottom) directly justified modeling Region as a hierarchical random effect.',
                    surface: 'light',
                },
                {
                    src: 'projects/applied-bayesian-data-analysis/ppc-ar1-model.webp',
                    badge: 'bayesplot · PPC',
                    title: 'Posterior Predictive Check (AR(1) Model)',
                    caption:
                        'Simulated posterior predictive draws (y_rep) closely track the multimodal log-extent density across the 14 Arctic subregions.',
                    surface: 'light',
                },
                {
                    src: 'projects/applied-bayesian-data-analysis/ar1-trace-plots.webp',
                    badge: 'Stan HMC · Convergence',
                    title: 'MCMC Trace Plots (AR(1) Model)',
                    caption:
                        'Both HMC chains mix cleanly across intercept, slope, regional SD, residual sigma, and ar[1] with R-hat = 1.00 and zero post-warmup divergences.',
                    surface: 'light',
                },
            ],
            takeaways: [
                'Modeling temporal persistence made a decisive difference: adding an AR(1) residual structure (phi = 0.58, 95% CI [0.50, 0.66]) gained +73.3 ELPD units (SE = 27.6) over an independent-error hierarchical model.',
                'Inferences held steady under prior tightening: refitting both models with narrower normal and exponential priors barely shifted posterior means or credible intervals and preserved the exact LOO ranking.',
                'Two observations in the AR(1) model produced Pareto k > 0.7 (1.16 and 1.09) during LOO cross-validation. While unlikely to overturn a 2.65-SE margin, moment matching or partial reloo is the right way to refine influential points.',
                'Natural modeling extensions for follow-up work: centering Year around 2000 for interpretable intercepts, adding region-specific random slopes (1 + Year_c | Region) to estimate distinct regional decline rates, and modeling monthly seasonal curves with splines or Gaussian processes.',
            ],
        },
    },
    {
        id: 'simulation-based-inference',
        title: 'Simulation-Based Inference for LIF Neurons',
        description: 'Amortized neural posterior estimation for a 6-parameter Leaky Integrate-and-Fire neuron simulator in BayesFlow 2, evaluating parameter recovery, calibration, and passive-parameter identifiability.',
        thumbnail: 'projects/simulation-based-inference/simulation-based-inference_thumb.webp',
        githubLink: 'https://github.com/r-a-j/simulation-based-inference',
        githubReadmeUrl: 'https://raw.githubusercontent.com/r-a-j/simulation-based-inference/refs/heads/main/README.md',
        techStack: ['Python', 'BayesFlow', 'TensorFlow', 'Keras', 'CouplingFlow', 'SciPy', 'NumPy', 'Matplotlib'],
        rating: 5,
        category: 'Bayesian Statistics',
        year: 2025,
        language: 'Python',
        caseStudy: {
            context: 'TU Dortmund · Simulation-Based Inference',
            role: 'Team of 3 · Prof. Dr. Paul Bürkner',
            subtitle:
                'Training an amortized neural posterior estimator (CNN + GRU summary network and CouplingFlow) in BayesFlow 2 to infer six biophysical Leaky Integrate-and-Fire neuron parameters directly from 50 ms voltage traces without an explicit likelihood.',
            metrics: [
                {
                    value: 'r >= 0.998',
                    label: '4 Threshold & Reset Params',
                    detail: 'Held-out test recovery (400 traces, 1,000 posterior draws each): E_L = 1.000, V_res = 1.000, t_ref = 0.999, V_th = 0.998.',
                },
                {
                    value: '10,000 Traces',
                    label: 'Offline Simulation Budget',
                    detail: '8,000 train / 2,000 validation plus 400 unseen test traces (50 ms window at 0.1 ms step = 501 voltage samples).',
                },
                {
                    value: 'val_loss -8.14',
                    label: 'Epoch 95 Best Checkpoint',
                    detail: 'Trained 100 epochs (Adam, batch 64, ReduceLROnPlateau) on an RTX 3070 Laptop GPU with clean convergence and no overfitting.',
                },
                {
                    value: 'Cm & g_L',
                    label: 'Identifiability Diagnosed',
                    detail: 'Passive parameters drop to r = 0.491 and r = 0.046 with near-zero contraction, exposing structural confounding via tau_m = Cm/g_L.',
                },
            ],
            problem:
                'Mechanistic neuron models like Leaky Integrate-and-Fire (LIF) are straightforward to simulate forward, but discrete spike thresholds, voltage resets, refractory holdouts, and stochastic colored synaptic currents make the analytical likelihood intractable for standard MCMC. Simulation-based inference (SBI) bypasses the likelihood by learning a neural posterior directly from simulated parameter-trace pairs, while also showing which biophysical parameters are genuinely identifiable from voltage recordings alone.',
            ownership:
                'Completed in a 3-person M.Sc. Data Science group (with Harsh Rana and Siddhartha Karki) in Prof. Dr. Paul Bürkner\'s Simulation-Based Inference course at TU Dortmund (Aug 2025). I authored and ran the full Python pipeline in the repository: implementing the LIF Euler integrator, ordered biophysical prior sampler (V_res < E_L < V_th), colored synaptic current generator, BayesFlow 2 TimeSeriesNetwork + CouplingFlow training script on GPU, and all recovery, SBC, contraction, and predictive check diagnostics.',
            approachHeading: 'Simulator, Amortized Estimator & Diagnostics',
            approach: [
                {
                    label: '01 · Forward LIF Simulator',
                    title: '6 Biophysical Priors & Colored Input',
                    description:
                        'Simulated 10,000 single-compartment LIF voltage traces over 50 ms (dt = 0.1 ms, 501 time steps) with explicit Euler integration. Sampled six uniform biophysical priors (Cm, g_L, E_L, V_th, V_res, t_ref) under an enforced V_res < E_L < V_th ordering constraint, driven by an exponentially filtered colored synaptic current (tau = 10 ms, 10 Hz modulation) with random per-trial amplitude A in [0.3, 3.0] nA.',
                },
                {
                    label: '02 · BayesFlow 2 Pipeline',
                    title: 'CNN + GRU Encoder & CouplingFlow',
                    description:
                        'Wrapped the batched simulator in BayesFlow 2 BasicWorkflow with float32 casting and z-score standardization via Adapter. Coupled a TimeSeriesNetwork (1D CNN + GRU) to summarize each 501-step voltage trace with a conditional CouplingFlow normalizing flow. Trained offline on an 8,000/2,000 split for 100 epochs (Adam lr = 1e-3, batch 64, ReduceLROnPlateau, ModelCheckpoint), reaching best validation loss -8.1362 at epoch 95.',
                },
                {
                    label: '03 · Posterior Validation',
                    title: 'Recovery, SBC, Contraction & PPC',
                    description:
                        'Evaluated amortized posteriors on 400 unseen test traces (1,000 posterior draws per trace) plus BayesFlow default diagnostics on the 2,000-trace validation set (500 draws). Audited point recovery (Pearson r), rank-based Simulation-Based Calibration (SBC) ECDFs against 95% uniformity bands, posterior z-score vs. contraction plots, and posterior predictive voltage overlays re-simulated through the full stochastic LIF model.',
                },
            ],
            resultsTable: {
                title: 'Six-Parameter Biophysical Prior Ranges & Posterior Diagnostics',
                subtitle:
                    'Test recovery measured on 400 held-out traces (1,000 posterior draws each); posterior contraction and SBC measured on 2,000 validation traces (500 draws each).',
                columns: ['Parameter', 'Prior Support', 'Test Pearson r', 'Posterior Contraction', 'Identifiability & Calibration'],
                rows: [
                    {
                        cells: ['E_L (Resting potential)', '[-80, -65] mV', '1.000', '~1.00 (Sharp)', 'Near-exact recovery; slight positive SBC rank shift'],
                        highlight: true,
                    },
                    {
                        cells: ['V_res (Reset potential)', '[-80, -70] mV (< E_L)', '1.000', '~1.00 (Sharp)', 'Near-exact recovery; SBC shift linked to -80 mV clip boundary'],
                        highlight: true,
                    },
                    {
                        cells: ['t_ref (Refractory period)', '[1, 5] ms', '0.999', '~1.00 (Sharp)', 'Sharp recovery; rank ECDF well inside 95% band'],
                        highlight: true,
                    },
                    {
                        cells: ['V_th (Spike threshold)', '[-60, -50] mV', '0.998', '~1.00 (Sharp)', 'Sharp recovery; rank ECDF well inside 95% band'],
                        highlight: true,
                    },
                    {
                        cells: ['Cm (Membrane capacitance)', '[100, 200] pF', '0.491', 'Low (0.0 to 0.5)', 'Weakly identified; confounded through tau_m = Cm / g_L'],
                    },
                    {
                        cells: ['g_L (Leak conductance)', '[5, 15] nS', '0.046', 'Near 0 (Prior-like)', 'Unidentifiable under unobserved varying input amplitude A'],
                    },
                ],
                footnote:
                    'Ordering V_res < E_L < V_th is enforced by shifting violating draws by 2 to 5 mV and clipping back to prior bounds. Validation recovery (2,000 traces, 500 draws) closely mirrors test recovery (Cm = 0.432, g_L = 0.066, E_L = 1.000, V_th = 0.998, V_res = 1.000, t_ref = 0.999).',
            },
            figuresHeading: 'Posterior Diagnostics & Simulator Checks',
            figuresIntro:
                'Plots exported directly from main.ipynb and BayesFlow 2 diagnostic routines. Click any figure to inspect full resolution.',
            figures: [
                {
                    src: 'projects/simulation-based-inference/param-recovery.webp',
                    badge: '400 Held-Out Traces',
                    title: 'Posterior Mean vs. Ground Truth (All 6 Parameters)',
                    caption:
                        'E_L (r = 1.000), V_res (r = 1.000), t_ref (r = 0.999), and V_th (r = 0.998) hug the diagonal, while Cm (0.491) and g_L (0.046) flatten toward the prior mean.',
                    surface: 'light',
                },
                {
                    src: 'projects/simulation-based-inference/ppc-voltage-trace.webp',
                    badge: 'Generative Check',
                    title: 'Posterior Predictive Check (10 Posterior Draws)',
                    caption:
                        'Simulated voltage traces from posterior draws (blue) recover the spike threshold, reset floor, and firing cadence of the observed trace (black) under freshly resampled colored input.',
                    surface: 'light',
                },
                {
                    src: 'projects/simulation-based-inference/z-score-contraction.webp',
                    badge: 'BayesFlow · Contraction',
                    title: 'Posterior Z-Score vs. Posterior Contraction',
                    caption:
                        'Contraction cleanly splits identifiable parameters (parameters_2..5 pinned at 1.0) from passive parameters (parameters_0..1 near 0), where centered z-scores show honest uncertainty rather than overconfidence.',
                    surface: 'light',
                    wide: true,
                },
                {
                    src: 'projects/simulation-based-inference/calibration-ecdf.webp',
                    badge: 'SBC · 95% Bands',
                    title: 'Simulation-Based Calibration Rank ECDFs',
                    caption:
                        'V_th (parameters_3) and t_ref (parameters_5) sit inside the 95% uniformity bands, while subtle rank shifts show up on E_L (parameters_2) and V_res (parameters_4) near the clipped -80 mV prior boundary.',
                    surface: 'light',
                    wide: true,
                },
                {
                    src: 'projects/simulation-based-inference/loss-trajectory.webp',
                    badge: '100 Epochs · Adam',
                    title: 'Training & Validation Loss Trajectory',
                    caption:
                        'Validation loss tracks training loss smoothly from 3.08 down to -8.14 (epoch 95) under ReduceLROnPlateau scheduling without overfitting.',
                    surface: 'light',
                    wide: true,
                },
                {
                    src: 'projects/simulation-based-inference/sensitivity-min-med-max.webp',
                    badge: 'Simulator Sensitivity',
                    title: 'LIF Voltage Response (Min / Median / Max Priors)',
                    caption:
                        'Overlaying extreme and median prior draws shows why threshold, reset, and refractory changes visibly reshape spike trains while passive membrane changes are much subtler.',
                    surface: 'light',
                    wide: true,
                },
            ],
            takeaways: [
                'Once trained (~12 minutes on an RTX 3070 Laptop GPU), the amortized CouplingFlow generates 1,000 posterior draws per voltage trace in seconds without deriving or evaluating an explicit likelihood.',
                'Weak recovery on Cm (r = 0.491) and g_L (r = 0.046) reflects a structural identifiability limit, not failed optimization: when per-trial input amplitude A varies unobserved, subthreshold voltage mainly depends on the ratios tau_m = Cm/g_L and R_m = 1/g_L.',
                'Reading SBC rank ECDFs alongside point recovery exposed subtle sub-millivolt calibration shifts on E_L and V_res that Pearson r = 1.000 hides, partly tied to clipping V_res at -80 mV when enforcing V_res < E_L.',
                'Practical next steps to unlock passive parameters: reparameterize inference to (tau_m, R_m) or record/fix input current amplitude A, extend recording windows from 50 ms to 200-500 ms using multi-level step and chirp stimuli, and replace boundary clipping with rejection sampling for V_res < E_L.',
            ],
        },
    },
    {
        id: 'monte-carlo-simulation',
        title: 'Bayesian Logistic Regression via Metropolis-Hastings',
        description: 'From-scratch multi-chain Random Walk Metropolis-Hastings sampler in R estimating full posteriors and credible intervals on the Pima Indians Diabetes dataset, validated against Frequentist MLE.',
        thumbnail: 'projects/monte-carlo-simulation/monte-carlo-simulation_thumb.webp',
        githubLink: 'https://github.com/r-a-j/Project_Bayes_Logistic',
        githubReadmeUrl: 'https://raw.githubusercontent.com/r-a-j/Project_Bayes_Logistic/refs/heads/main/README.md',
        techStack: ['R', 'Metropolis-Hastings', 'MCMC', 'coda', 'mvtnorm', 'caret', 'renv', 'LaTeX'],
        rating: 5,
        category: 'Bayesian Statistics',
        year: 2026,
        language: 'R',
        caseStudy: {
            context: 'TU Dortmund · On the Theory & Practice of Monte Carlo Simulations',
            role: 'Team of 2 · Prof. Dr. Katja Ickstadt & Zeyu Ding',
            subtitle:
                'Building a multi-chain Random Walk Metropolis-Hastings sampler from scratch in R to infer full posterior distributions for binary diabetes prediction without relying on Stan or JAGS.',
            metrics: [
                {
                    value: '120,000 Draws',
                    label: '3 Chains × 40k Post-Burn-In',
                    detail: 'Custom RWMH sampler in R: 3 chains × 50,000 iterations (10,000 burn-in) initialized from overdispersed N(0, 2) states.',
                },
                {
                    value: 'R-hat <= 1.01',
                    label: 'Multi-Chain Convergence',
                    detail: 'Univariate and multivariate Gelman-Rubin PSRF strictly <= 1.01, with ESS from 2,054 (BMI) to 3,113 (Intercept).',
                },
                {
                    value: '77.78% Acc',
                    label: 'Held-Out Test Set (N = 153)',
                    detail: '95% CI [70.36%, 84.09%] vs. 65.36% baseline (p = 0.00059); 74.13% balanced accuracy, 62.26% diabetes recall, 86.00% specificity.',
                },
                {
                    value: 'MLE Aligned',
                    label: 'Validated Against glm()',
                    detail: 'All 9 posterior means and 95% credible intervals closely match Frequentist MLE on standardized clinical predictors.',
                },
            ],
            problem:
                'Logistic regression has no conjugate prior for a multivariate Gaussian prior on its coefficients, so the posterior normalizing constant cannot be solved in closed form. Rather than treating Stan or JAGS as a black box, this project implements a Random Walk Metropolis-Hastings (RWMH) sampler directly in R to estimate full posterior distributions and credible intervals across 8 clinical risk factors on the Pima Indians Diabetes dataset (768 patients).',
            ownership:
                'Completed as a two-person M.Sc. Data Science project (with Harsh Rana) for Prof. Dr. Katja Ickstadt and Zeyu Ding\'s course On the Theory and Practice of Monte Carlo Simulations (Winter Semester 2025/26, TU Dortmund). I built the reproducible 3-chain MCMC workflow in R with overdispersed starts, coda Gelman-Rubin (R-hat) and ESS diagnostics, renv dependency locking, portable here::here() paths, and 3x3 diagnostic figures, and authored the final LaTeX technical report.',
            approachHeading: 'Preprocessing, Custom MCMC Kernel & Diagnostics',
            approach: [
                {
                    label: '01 · Preprocessing & Baseline GLM',
                    title: 'Standardization & 80/20 Split',
                    description:
                        'Standardized all 8 clinical predictors (Pregnancies, Glucose, BloodPressure, SkinThickness, Insulin, BMI, DiabetesPedigreeFunction, Age) to mean 0 and SD 1 so an isotropic proposal navigates posterior geometry evenly. Split the 768 patients 80/20 (615 train, 153 test, seed 2026) and fit a binomial glm() baseline as the MLE reference.',
                },
                {
                    label: '02 · Custom RWMH Sampler',
                    title: 'Log-Posterior & 3 Overdispersed Chains',
                    description:
                        'Implemented the log-posterior manually combining a Bernoulli logistic likelihood (with epsilon clamping against log(0)) and a weakly informative N(0, 100 I) prior. Simulated 3 independent chains of 50,000 iterations (10,000 burn-in) starting from N(0, 2) draws with an isotropic multivariate normal random walk tuned to step variance 0.003 (~30-50% acceptance).',
                },
                {
                    label: '03 · Convergence & Validation',
                    title: 'R-hat, ESS, MLE Overlay & Test Scoring',
                    description:
                        'Audited convergence via coda::gelman.diag (all univariate and multivariate R-hat <= 1.01), coda::effectiveSize (ESS 2,054 to 3,113), and LOWESS trace overlays. Verified posterior accuracy by plotting Frequentist MLE lines directly over all 9 marginal posterior densities and evaluating posterior-mean predictions on the 153-patient held-out set.',
                },
            ],
            resultsTable: {
                title: 'Bayesian RWMH Posteriors vs. Frequentist MLE (Standardized Predictors)',
                subtitle:
                    'Pooled across 3 chains (120,000 post-burn-in draws) on 615 training patients with weakly informative prior Beta ~ N(0, 100 I).',
                columns: ['Parameter', 'Freq. MLE', 'MLE 95% CI', 'Bayes Mean', 'Bayes 95% CI', '95% CI Signal'],
                rows: [
                    {
                        cells: ['Glucose', '1.020', '[0.773, 1.283]', '1.042', '[0.785, 1.308]', 'Strong positive driver'],
                        highlight: true,
                    },
                    {
                        cells: ['BMI', '0.794', '[0.541, 1.062]', '0.813', '[0.556, 1.079]', 'Strong positive driver'],
                        highlight: true,
                    },
                    {
                        cells: ['Pregnancies', '0.379', '[0.148, 0.616]', '0.384', '[0.153, 0.617]', 'Positive effect (> 0)'],
                    },
                    {
                        cells: ['DiabetesPedigreeFunction', '0.325', '[0.107, 0.548]', '0.334', '[0.107, 0.561]', 'Positive effect (> 0)'],
                    },
                    {
                        cells: ['Age', '0.206', '[-0.030, 0.442]', '0.212', '[-0.026, 0.451]', 'Mild positive (crosses 0)'],
                    },
                    {
                        cells: ['BloodPressure', '-0.191', '[-0.409, 0.025]', '-0.198', '[-0.418, 0.019]', 'Uncertain (crosses 0)'],
                    },
                    {
                        cells: ['Insulin', '-0.090', '[-0.319, 0.141]', '-0.091', '[-0.324, 0.143]', 'No clear effect (374 raw zeros)'],
                    },
                    {
                        cells: ['SkinThickness', '-0.018', '[-0.258, 0.225]', '-0.017', '[-0.264, 0.232]', 'Centered near 0 (227 raw zeros)'],
                    },
                    {
                        cells: ['Intercept', '-0.853', '[-1.070, -0.646]', '-0.863', '[-1.074, -0.654]', 'Baseline log-odds'],
                    },
                ],
                footnote:
                    'Held-out test confusion matrix (N = 153, 0.5 cutoff): 86 TN, 14 FP, 20 FN, 33 TP for Diabetes (Outcome = 1). Overall accuracy = 77.78%, balanced accuracy = 74.13%, diabetes recall (sensitivity) = 62.26%, healthy specificity = 86.00%, diabetes precision = 70.21%.',
            },
            figuresHeading: 'MCMC Convergence & Posterior Validation Plots',
            figuresIntro:
                'Vector PDFs exported directly by Code/main_analysis.R across 120,000 pooled post-burn-in draws. Click any figure to inspect full resolution.',
            figures: [
                {
                    src: 'projects/monte-carlo-simulation/posterior-density.webp',
                    badge: '120k Draws · MLE Check',
                    title: 'Marginal Posterior Densities vs. Frequentist MLE',
                    caption:
                        'All 9 posterior density curves peak right on top of the red dashed glm() MLE vertical lines, confirming the custom RWMH sampler targets the true posterior.',
                    surface: 'light',
                },
                {
                    src: 'projects/monte-carlo-simulation/trace-plots.webp',
                    badge: '3 Chains · R-hat <= 1.01',
                    title: 'Pooled Post-Burn-In MCMC Trace Plots',
                    caption:
                        'Stationary horizontal bands and flat blue LOWESS curves across 120,000 pooled draws confirm healthy mixing across all 9 parameters (ESS 2,054 to 3,113).',
                    surface: 'light',
                },
            ],
            takeaways: [
                'The from-scratch RWMH sampler reproduced all 9 Frequentist MLE estimates within 0.02 standardized log-odds units while giving direct posterior probability intervals for every clinical risk factor.',
                'Glucose (mean 1.042, 95% CI [0.785, 1.308]) and BMI (0.813, [0.556, 1.079]) dominate diabetes risk, followed by Pregnancies and DiabetesPedigreeFunction; SkinThickness and Insulin remain centered near zero.',
                'At the default 0.5 threshold on the 153-patient test split, the classifier reaches 77.78% accuracy (86.00% specificity on healthy patients, 62.26% recall on diabetic patients, 70.21% diabetes precision). Clinical screening would tune the probability cutoff below 0.5 and integrate over full posterior draws.',
                'Two direct next steps for stronger clinical modeling: impute zero-encoded missing measurements in the Pima dataset (374 raw zeros in Insulin, 227 in SkinThickness) as latent variables, and replace isotropic random-walk proposals (ESS ~2% of raw draws) with adaptive covariance MCMC or HMC/NUTS.',
            ],
        },
    },
    {
        id: 'georeferenced-microdata-anonymization',
        title: 'Anonymization of Georeferenced Microdata',
        description: 'Spatial k-anonymity benchmark of Verified Neighbor geomasking (Richter 2018) vs. Random Perturbation and Donut Geomasking on 125,612 real OpenStreetMap Dortmund buildings (EPSG:25832), cross-validated on Erie County, NY.',
        thumbnail: 'projects/georeferenced-microdata-anonymization/georeferenced-microdata-anonymization_thumb.webp',
        githubLink: 'https://github.com/r-a-j/georeferenced-microdata-anonymization',
        githubReadmeUrl: 'https://raw.githubusercontent.com/r-a-j/georeferenced-microdata-anonymization/main/README.md',
        techStack: ['Python', 'OpenStreetMap', 'EPSG:25832 (UTM)', 'SciPy cKDTree', 'Spatial Privacy', 'Ripley K/L', 'Kulldorff Scan', 'NumPy', 'Matplotlib'],
        rating: 5,
        category: 'Geospatial & Privacy',
        year: 2024,
        language: 'Python',
        caseStudy: {
            context: 'TU Dortmund · M.Sc. Seminar (Statistical Disclosure Control)',
            role: 'Individual Seminar Paper, Talk & Real-OSM Python Benchmark · Prof. Dr. Rainer Lenz',
            subtitle:
                'Evaluating how to anonymize individual-level location records against reverse-geocoding attacks on real OpenStreetMap building footprints (Dortmund, Germany + Erie County, NY) without destroying local spatial patterns or disease hotspot detection.',
            metrics: [
                {
                    value: '100% k-Safe',
                    label: 'Worst-Case Privacy Floor',
                    detail: 'Verified Neighbor guaranteed exact target k and 100% verified residential OSM placement in Dortmund vs. 40.1-46.6% valid residential placement and min k = 10 for fixed-radius RP.',
                },
                {
                    value: '12.4 m RMSE',
                    label: 'Sub-1 km Pattern Fidelity',
                    detail: 'Besag L(r)-r RMSE below 1 km on Dortmund dropped from 274.3 m (RP 905 m) and 174.9 m (Donut) down to 12.4 m (VN Env k=50) and 21.7 m (VN Env k=100).',
                },
                {
                    value: '0.808 Jaccard',
                    label: 'Hotspot Scan Recovery',
                    detail: 'Kulldorff Poisson scan recovered 2.76/3 true Dortmund tiles (0.88 outside) under VN Env k=100 vs. 0.339 Jaccard (4.92 outside) for RP 905 m.',
                },
                {
                    value: '179k Buildings',
                    label: 'Real OSM Dual-City Audit',
                    detail: '125,612 real Dortmund OSM buildings (EPSG:25832) primary benchmark + 53,394 Erie County, NY buildings (EPSG:26918) cross-validation (80,000 runs per city).',
                },
            ],
            problem:
                'Publishing individual-level geospatial records (health registries, mobility logs, or environmental exposure tables) creates a direct reverse-geocoding threat. Coarse postcode aggregation hides addresses but destroys local distance analysis and hotspot detection. Meanwhile, fixed-radius random perturbation cannot adapt to real urban morphology: on compact Dortmund, a 905 m radius over-masks central neighborhoods up to k = 2,570 and scatters ~60% of masked points onto garages, parks, Phoenix-See, or commercial land, while tightening the radius to 500 m drops sparse outskirt privacy down to k = 10.',
            ownership:
                'Completed individually for Prof. Dr. Rainer Lenz\'s M.Sc. Seminar on Anonymization of Georeferenced Microdata at TU Dortmund (Winter Term 2023/24). Alongside the 12-page technical report and 40-slide presentation evaluating Wayne Richter\'s (2018) Verified Neighbor geomasking framework, I built an open-source, unit-tested Python benchmark that fetches real OpenStreetMap building footprints via Overpass, projects WGS84 to metric UTM (EPSG:25832 & EPSG:26918) in pure NumPy, and compares cKDTree Verified Neighbor against Random Perturbation and Donut Geomasking using Hotelling T², Rayleigh tests, Besag L(r)-r, and Kulldorff Poisson spatial scans.',
            approachHeading: 'Real-OSM Pipeline, Geomasking Engine & Spatial Audit',
            approach: [
                {
                    label: '01 · Real OSM & UTM Projection',
                    title: 'Dortmund (125k) + Erie County (53k)',
                    description:
                        'Fetched public OpenStreetMap building centroids via Overpass and projected them to exact metric UTM (EPSG:25832 for Dortmund, EPSG:26918 for Erie County) using 4th-order transverse Mercator series in pure NumPy. Handled real German ALKIS vs. US NYS GIS building-tag differences to isolate 58,462 verified residential buildings in Dortmund and 50,252 in Erie County, sampling 160 residential centroids per city (100 uniform-null background + 35 primary + 25 secondary cluster; zero personal data).',
                },
                {
                    label: '02 · Spatial Masking Engine',
                    title: 'cKDTree Verified Neighbor vs. Baselines',
                    description:
                        'Benchmarked Verified Neighbor (SciPy cKDTree over verified residences with a strict 50 m exclusion ring and optional environmental service-zone matching, k = 50 to 350) against uniform-area Random Perturbation (r = 500 m European scale and r = 905 m Richter baseline) and density-adaptive Donut Geomasking (Hampton et al., k_min = 100).',
                },
                {
                    label: '03 · Privacy & Utility Audit',
                    title: '50 Replicates, Ripley L(r) & Kulldorff Scan',
                    description:
                        'Audited 10 masking configurations x 50 Monte Carlo runs per region (80,000 masked realizations per city): worst-case realized k, <= 25 m residential placement validity, Hotelling T² mean-center shift, Rayleigh circular directional bias, Besag L(r)-r pattern RMSE, and Kulldorff discrete Poisson cluster Jaccard recovery.',
                },
            ],
            resultsTable: {
                title: 'Dortmund, Germany: 50-Replicate Spatial Privacy vs. Utility Benchmark (125,612 Real OSM Buildings)',
                subtitle:
                    'Projected to EPSG:25832 (UTM 32N; 58,462 residential, 67,150 non-residential, 12 x 12 metric grid, 160 subjects, seed = 42).',
                columns: ['Geomasking Method', 'Achieve k (%)', 'Min / Max k', 'Valid Res. (%)', 'Same Env (%)', 'Mean Disp (m)', 'Sub-1 km L(r) RMSE', 'Cluster Jaccard'],
                rows: [
                    {
                        cells: ['Random Perturbation (r = 500 m)', '98.8%', '10 / 1,101', '46.6%', '96.3%', '336.2 m', '130.1 m', '0.385 (2.52 / 4.44)'],
                    },
                    {
                        cells: ['Random Perturbation (r = 905 m)', '99.4%', '57 / 2,570', '40.1%', '88.1%', '600.7 m', '274.3 m', '0.339 (2.36 / 4.92)'],
                    },
                    {
                        cells: ['Donut Geomasking (k_min = 100, Env)', '99.4%', '95 / 4,227', '45.3%', '100.0%', '558.3 m', '174.9 m', '0.355 (2.28 / 4.52)'],
                    },
                    {
                        cells: ['Verified Neighbor (All, k = 50)', '100.0%', '50 / 50', '100.0%', '98.4%', '105.9 m', '13.8 m', '0.645 (2.54 / 1.62)'],
                        highlight: true,
                    },
                    {
                        cells: ['Verified Neighbor (All, k = 100)', '100.0%', '100 / 100', '100.0%', '98.3%', '143.7 m', '27.1 m', '0.627 (2.48 / 1.76)'],
                        highlight: true,
                    },
                    {
                        cells: ['Verified Neighbor (Env, k = 50)', '100.0%', '50 / 50', '100.0%', '100.0%', '109.7 m', '12.4 m', '0.768 (2.70 / 1.06)'],
                        highlight: true,
                    },
                    {
                        cells: ['Verified Neighbor (Env, k = 100)', '100.0%', '100 / 100', '100.0%', '100.0%', '154.5 m', '21.7 m', '0.808 (2.76 / 0.88)'],
                        highlight: true,
                    },
                    {
                        cells: ['Verified Neighbor (Env, k = 200)', '100.0%', '200 / 200', '100.0%', '100.0%', '224.0 m', '32.4 m', '0.704 (2.68 / 1.64)'],
                    },
                ],
                footnote:
                    'Cluster column shows mean Jaccard (true in / false outside of 3 ground-truth Dortmund tiles). Cross-region validation on Erie County, NY (EPSG:26918, 53,394 real OSM buildings, mirroring Richter 2018) confirmed the same pattern: RP 905 m left 11/160 subjects below k = 100 (min k = 40, 36.5% valid res., 409.3 m sub-1 km RMSE) and Donut smeared the 9-tile cluster across 10.22 outside tiles (Jaccard 0.246), whereas Verified Neighbor (All, k = 50) achieved 100% exact k, 149.3 m mean displacement, 33.9 m sub-1 km RMSE, and 0.916 cluster Jaccard (0.06 outside). Full Erie County CSV and plots are stored in the repository.',
            },
            figuresHeading: 'Dortmund OpenStreetMap Diagnostics & Cluster Scans',
            figuresIntro:
                'Generated directly by src/run_benchmark.py on 125,612 real Dortmund OSM buildings (EPSG:25832; map data (c) OpenStreetMap contributors, ODbL 1.0). Click any figure to inspect full resolution.',
            figures: [
                {
                    src: 'projects/georeferenced-microdata-anonymization/spatial-methods-comparison.webp',
                    badge: '125,612 OSM Buildings',
                    title: 'City-Scale Spatial Footprints Across Dortmund (4 Methods)',
                    caption:
                        'Random Perturbation (40.1% valid residential) and Donut Geomasking (45.3%) scatter surrogates across Phoenix-See, parks, garages, and industrial belts, while Verified Neighbor stays 100% on real residential OSM buildings and honors the service boundary under Env matching.',
                    surface: 'light',
                    wide: true,
                },
                {
                    src: 'projects/georeferenced-microdata-anonymization/vn-winnowing-dortmund.webp',
                    badge: 'Dortmund OSM · Env k=50',
                    title: 'Verified Neighbor Step-by-Step Winnowing',
                    caption:
                        'Filtering real Dortmund OSM buildings along the east-west corridor outside a 50 m exclusion ring isolates an exact k = 50 same-zone residential pool within 311 m.',
                    surface: 'light',
                },
                {
                    src: 'projects/georeferenced-microdata-anonymization/sparse-outskirt-comparison.webp',
                    badge: 'Sparse Outskirts · k=100',
                    title: 'Fixed 905 m RP vs. Adaptive Verified Neighbor',
                    caption:
                        'On Dortmund\'s sparse southern outskirts, fixed 905 m Random Perturbation captures only 54 residences, whereas adaptive Verified Neighbor expands smoothly to 1,044 m to guarantee k = 100.',
                    surface: 'light',
                },
                {
                    src: 'projects/georeferenced-microdata-anonymization/realized-k-anonymity.webp',
                    badge: 'Worst-Case Privacy Floor',
                    title: 'Realized Spatial k-Anonymity Across 160 Subjects',
                    caption:
                        'Rank-ordered surrogate pools expose the fixed-radius dilemma: RP 905 m over-masks inner Dortmund up to k = 2,570 while dropping to k = 57 on outskirts, and RP 500 m dips to k = 10.',
                    surface: 'light',
                },
                {
                    src: 'projects/georeferenced-microdata-anonymization/net-displacement-cdf.webp',
                    badge: '50 Replicates · Spatial Bias',
                    title: 'Net Mean-Center Displacement CDF',
                    caption:
                        'Verified Neighbor holds far smaller net spatial displacement across 50 replicates (mean 105.9-154.5 m) than fixed-radius RP 905 m (600.7 m) or Donut Geomasking (558.3 m).',
                    surface: 'light',
                },
                {
                    src: 'projects/georeferenced-microdata-anonymization/besag-l-pattern-fidelity.webp',
                    badge: 'Ripley / Besag L(r)-r',
                    title: 'Spatial Point-Pattern Fidelity on Dortmund',
                    caption:
                        'Verified Neighbor tracks unmasked Dortmund L(r)-r within 12.4-21.7 m below 1 km, while RP 905 m (274.3 m RMSE) and Donut (174.9 m RMSE) severely flatten local clustering.',
                    surface: 'light',
                },
                {
                    src: 'projects/georeferenced-microdata-anonymization/kulldorff-cluster-recovery.webp',
                    badge: 'Kulldorff Poisson Scan',
                    title: 'Primary Hotspot Cluster Recovery Across 50 Runs',
                    caption:
                        'Verified Neighbor (Env, k = 100) locks cleanly onto the 3 red ground-truth Hoerde/Phoenix-See South tiles (Jaccard 0.808), while RP 905 m (0.339) and Donut (0.355) blur the hotspot outward.',
                    surface: 'light',
                },
            ],
            takeaways: [
                'Running on two real OSM cities exposes why hand-tuned fixed radii fail in production: Richter\'s 905 m Erie County radius massively over-masks compact Dortmund (up to k = 2,570) while still dipping below k = 100 on outskirts, and tightening to 500 m drops worst-case privacy to k = 10 in Dortmund and leaves 21.2% of Erie County subjects below k = 100.',
                'Verified Neighbor eliminates impossible coordinates (zero points in lakes, parks, garages, or industrial zones), cuts mean displacement by 4x to 5.6x in Dortmund (105.9-154.5 m vs. 600.7 m RP 905 m), reduces sub-kilometer L(r)-r RMSE by up to 20x, and lifts Kulldorff cluster Jaccard from 0.339 to 0.808 (and 0.916 on Erie County).',
                'Real street networks naturally introduce directional pull at parks, rail corridors, and city edges: Hotelling T² (61.9%-71.9%) and Rayleigh (65.6%-72.5%) rates on Dortmund OSM match Richter\'s original Erie County empirical findings (43%-74% and 43%-69%), while strict environmental zone matching pushes rural search jumps up to 4.4 km.',
                'Practical deployment requires maintaining current residential address registries (e.g., German ALKIS cadastre or verified OSM building footprints), adapting OSM tag parsers across regions, and sizing k jointly with any non-spatial quasi-identifiers released alongside coordinates.',
            ],
        },
    },
    {
        id: 'eye-tracking-fixations',
        title: 'Eye-Tracking Fixation Dynamics & Detector Robustness',
        description: 'Log-Normal mixed-effects modeling, kiosk UI anomaly auditing (DoB=2000), right-censoring analysis, and OFAT fixation-detector sensitivity across 183,627 NEMO eye-tracking fixations (7,250 visitors, ages 3-93).',
        thumbnail: 'projects/eye-tracking/eye-tracking_thumb.webp',
        githubLink: 'https://github.com/r-a-j/Eye-Tracking-Fixations',
        githubReadmeUrl: 'https://raw.githubusercontent.com/r-a-j/Eye-Tracking-Fixations/main/README.md',
        techStack: ['Python', 'Mixed-Effects (REML)', 'Cubic B-Splines', 'Hessels / I-VT', 'Signal Processing', 'SciPy', 'pandas', 'Matplotlib'],
        rating: 5,
        category: 'Statistics',
        year: 2024,
        language: 'Python',
        caseStudy: {
            context: 'TU Dortmund · Case Studies I (Applied Statistical Modeling)',
            role: 'Team of 4 · Prof. Paul Bürkner & Dr. Šimon Kucharský',
            subtitle:
                'Testing lifespan age hypotheses and within-trial fixation dynamics across 7,250 NEMO Science Museum visitors while separating true cognitive patterns from kiosk UI defaults, fixation-order survivorship bias, 10-second right-censoring, and detector thresholds.',
            metrics: [
                {
                    value: '+14.5% Rise',
                    label: 'Ambient-to-Focal Trend',
                    detail: 'Over uncensored trial time (0.5 -> 7.0 s), median duration climbs from 199.2 ms to 228.2 ms before plateauing (LRT p = 9.2e-248).',
                },
                {
                    value: 'No Age U-Curve',
                    label: 'Lifespan Shift ~12 ms',
                    detail: 'Continuous Age splines (ages 3-93) show zero late-life rebound (-0.30%/decade, p = 0.123), dwarfed by viewer baselines (ICC 4.0%).',
                },
                {
                    value: '21.1% Spike',
                    label: 'DoB = 2000 Audit',
                    detail: 'Flagged 1,532 visitors defaulting to birth year 2000 (5x adjacent cohorts) and verified all models with and without them.',
                },
                {
                    value: '12-Config OFAT',
                    label: 'Real 60 Hz Trace Audit',
                    detail: 'Re-parsed 1,000 real 60 Hz gaze traces varying one parameter at a time (Adaptive Hessels + independent I-VT 20-40 deg/s).',
                },
            ],
            problem:
                'Most eye-tracking studies rely on small, homogeneous university cohorts, leaving lifespan hypotheses (that fixation durations shorten during childhood and lengthen again in older adulthood) difficult to test cleanly. On large museum free-viewing datasets (Strauch et al., 2023; 10-second viewing at 60 Hz), naive analyses run into four traps at once: unflagged kiosk UI birth-year defaults (DoB = 2000), heavily right-skewed durations that violate Gaussian residual assumptions, survivorship bias when indexing time by fixation order, and hard right-censoring at the 10-second trial cutoff.',
            ownership:
                'Completed as a 4-person M.Sc. Case Study at TU Dortmund (Prof. Paul Bürkner and Dr. Šimon Kucharský, Winter Term 2024/25). I handled raw NEMO preprocessing, Hessels and I-VT fixation extraction across the 60 Hz recordings, Python EDA, and the individual technical report, implementing a unit-tested Python pipeline with an exact Woodbury REML/ML random-intercept LMM solver (verified to match lme4 to 5 digits), continuous cubic B-splines for age and onset time, explicit censoring and DoB = 2000 sensitivity audits, and a 12-configuration OFAT detector benchmark on 1,000 real gaze traces.',
            approachHeading: 'Data Audit, Log-Normal Spline LMM & OFAT Robustness',
            approach: [
                {
                    label: '01 · Audit & Log-Normal LMM',
                    title: 'DoB = 2000 Spike & Residual Diagnostics',
                    description:
                        'Audited 7,250 valid free-viewing visitors (183,627 fixations) and isolated 1,532 records stuck at kiosk default DoB = 2000 (Age 23). Modeled log(duration) via an exact REML/ML Log-Normal LMM instead of skewed raw-scale Gaussian models (cutting residual skewness from 4.82 to 0.42 and max outlier from 31.8 SD to 5.9 SD), and ran participant-level Kruskal-Wallis tests on independent viewer means.',
                },
                {
                    label: '02 · Continuous Splines & Censoring',
                    title: 'Elapsed Onset vs. Fixation Order',
                    description:
                        'Replaced fixation-order indexing (which drops artificially past Order 22 because only fast-saccading viewers reach 25-36 fixations in 10 s) with 5-df cubic B-splines over continuous trial onset time and continuous age, isolating the uncensored 0-8 s interior (>99% natural completions) from the 8-10 s right-censoring zone.',
                },
                {
                    label: '03 · OFAT & I-VT Detector Audit',
                    title: '1,000 Real 60 Hz Traces Re-Parsed',
                    description:
                        'Implemented clean MIT-licensed adaptive slow/fast velocity (Hessels et al., 2020) and fixed-threshold I-VT (Salvucci & Goldberg, 2000) detectors. Re-extracted fixations on 1,000 age-stratified 60 Hz traces across 12 one-factor-at-a-time settings (lambda, min_fix, min_amp, and I-VT 20-40 deg/s) and refit the LMM on every sweep.',
                },
            ],
            resultsTable: {
                title: 'Nested Log-Normal Mixed-Effects Model Sensitivity Across 5 Cohorts',
                subtitle:
                    'Exact ML Likelihood Ratio Tests and REML variance components for log(duration) ~ ns(onset, 5) + ns(age, 5) + (1 | ID).',
                columns: ['Sensitivity Cohort', 'Fixations (n)', 'Visitors (G)', 'ICC / R²c', 'Onset Rise (0.5->7 s)', 'Onset LRT p', 'Age Slope (/10 yr)', 'Age Spline p'],
                rows: [
                    {
                        cells: ['All Valid Free-Viewing (onset <= 8 s)', '156,598', '7,250', '4.0% / 4.7%', '+14.5% (199->228 ms)', '9.2e-248', '-0.30%', '0.123'],
                        highlight: true,
                    },
                    {
                        cells: ['Excl. DoB = 2000 Default (onset <= 8 s)', '123,214', '5,718', '4.0% / 4.7%', '+14.8% (200->229 ms)', '7.0e-198', '-0.32%', '0.085'],
                        highlight: true,
                    },
                    {
                        cells: ['Strict Valid = True & DoB != 2000', '98,234', '4,546', '4.0% / 4.7%', '+15.5% (200->231 ms)', '4.3e-164', '-0.51%', '0.024'],
                    },
                    {
                        cells: ['Excl. Initial Cross Fixation (Order > 0)', '149,348', '7,247', '4.0% / 4.5%', '+11.4% (206->229 ms)', '2.7e-162', '-0.35%', '0.138'],
                    },
                    {
                        cells: ['Full 0-10 s (Incl. Censored Tail)', '183,627', '7,250', '3.7% / 4.6%', '+17.7% (cutoff bias)', '< 1e-300', '-0.20%', '0.179'],
                    },
                ],
                footnote:
                    'OFAT detector audit on 1,000 stratified 60 Hz traces (results/ofat_robustness.csv): across all 12 Adaptive Hessels (lambda 2.0-3.0, min_fix 40-100 ms, min_amp 0.5-1.5 deg) and I-VT (20-40 deg/s) settings, the uncensored 0.5->7.0 s rise held consistently between +9.2% and +14.1% (all p <= 2.0e-28). Fixed-threshold I-VT induced a small -1.6% to -1.9%/decade age artifact from unadapted tracking noise that vanished under noise-adaptive Hessels thresholds (-0.40% to -0.53%/decade, p > 0.21).',
            },
            figuresHeading: 'Experimental Stimulus, Data Audit & OFAT Diagnostics',
            figuresIntro:
                'Original NEMO stimulus (Strauch et al., 2023) and diagnostic plots generated directly by src/run_analysis.py. Click any figure to inspect full resolution.',
            figures: [
                {
                    src: 'projects/eye-tracking/stimulus-original.webp',
                    badge: 'Experiment Stimulus',
                    title: 'Original 10-Second Free-Viewing Stimulus (1920x1080)',
                    caption:
                        'The feature-rich composite scene shown to 7,250 NEMO Science Museum visitors for 10 seconds at 60 Hz without task instructions (Strauch et al., 2023).',
                    surface: 'light',
                },
                {
                    src: 'projects/eye-tracking/stimulus-gaze-overlay.webp',
                    badge: '178,186 Fixations',
                    title: 'Empirical Fixation Density Overlay on Stimulus',
                    caption:
                        'Gaussian-smoothed density of 178,186 in-screen fixations across 7,250 visitors aligned pixel-exact to focal humans, faces, and animals.',
                    surface: 'light',
                },
                {
                    src: 'projects/eye-tracking/dob-2000-spike.webp',
                    badge: 'Data Quality Audit',
                    title: 'Participant Age Audit: Kiosk DoB = 2000 Default Spike',
                    caption:
                        '1,532 museum visitors (21.1%) cluster at Age 23 (DoB = 2000), ~5x neighboring cohorts, flagging a kiosk birth-year UI default audited across every model.',
                    surface: 'light',
                },
                {
                    src: 'projects/eye-tracking/lmm-residual-qq.webp',
                    badge: 'Model Diagnostics',
                    title: 'Standardized Residual Q-Q: Raw vs. Log-Normal LMM',
                    caption:
                        'Modeling log(duration) cuts standardized residual skewness from 4.82 to 0.39, excess kurtosis from 65.1 to 0.38, and max outlier from 31.8 SD to 5.8 SD.',
                    surface: 'light',
                },
                {
                    src: 'projects/eye-tracking/age-lifespan-splines.webp',
                    badge: 'RQ1 · Lifespan Age',
                    title: 'Continuous Lifespan Age Splines Across 3 Cohorts',
                    caption:
                        'Cubic B-splines (ages 3-93) reject a U-shaped late-life rebound across all sensitivity cohorts, shifting by only ~12 ms across 70 years (-0.30%/decade, p = 0.123).',
                    surface: 'light',
                },
                {
                    src: 'projects/eye-tracking/viewer-baseline-blups.webp',
                    badge: 'Random Intercepts · ICC 4.0%',
                    title: 'Between-Viewer Baseline Variability (7,250 BLUPs)',
                    caption:
                        'Individual viewer baseline medians span 44 ms across the 10th-90th BLUP percentiles (196-240 ms), completely dwarfing the entire 70-year lifespan age band (208-220 ms).',
                    surface: 'light',
                },
                {
                    src: 'projects/eye-tracking/trial-onset-and-censoring.webp',
                    badge: 'RQ2 · Trial Time',
                    title: 'Elapsed Trial Time (0-10 s) & 10-Second Right-Censoring',
                    caption:
                        'Over the uncensored 0-8 s interior, durations rise +14.5% (199 -> 228 ms) and plateau before the 10 s trial cutoff truncates ongoing fixations (96.9% final in 9.5-10 s).',
                    surface: 'light',
                },
                {
                    src: 'projects/eye-tracking/order-survivorship-bias.webp',
                    badge: 'Measurement Artifact',
                    title: 'Why Fixation Order Misleads (Survivorship Bias)',
                    caption:
                        'Fixation-order curves drop artificially past Order 22 solely because active viewer share collapses to fast-saccading participants who fit 25-36 fixations into 10 seconds.',
                    surface: 'light',
                },
                {
                    src: 'projects/eye-tracking/ofat-detector-robustness.webp',
                    badge: '12-Config OFAT · 1,000 Traces',
                    title: '12-Configuration OFAT & I-VT Detector Robustness',
                    caption:
                        'Varying one parameter at a time across Adaptive Hessels and independent I-VT (20-40 deg/s) shifts median duration by 17-33 ms while leaving the +9.2% to +14.1% ambient-to-focal rise invariant.',
                    surface: 'light',
                    wide: true,
                },
            ],
            takeaways: [
                'Separating continuous trial onset time (0-8 s uncensored interior) from fixation-order survivorship bias and 10-second trial-end right-censoring turned an apparent late-trial drop into the textbook ambient-to-focal progression (+14.5% median rise from 0.5 s to 7.0 s, then plateau).',
                'Continuous non-linear age splines across 7,250 visitors (ages 3-93) show no late-life U-shaped increase in fixation duration; any childhood shortening is ~10-12 ms and explains < 0.05% of variance compared to individual viewer baselines (ICC 4.0%) and within-trial scene salience (~95%).',
                'Auditing raw demographics caught 1,532 visitors (21.1%) stuck at kiosk default DoB = 2000, and switching from raw-duration LMM to Log-Normal LMM fixed severe skew (4.82 -> 0.42) and kurtosis (65.1 -> 0.42) violations.',
                'True one-factor-at-a-time (OFAT) re-extraction on 1,000 real 60 Hz gaze traces showed why noise-adaptive velocity detectors (Hessels et al., 2020) outperform fixed-threshold I-VT in heterogeneous populations: I-VT fragmented noisier older-viewer recordings into a spurious -1.9%/decade age slope that disappeared under adaptive thresholding.',
            ],
        },
    },
    {
        id: 'world-value-survey',
        title: 'World Values Survey: Institutional Trust Analysis',
        description: 'Cross-national (66 countries, 97,220 respondents) and multi-decade (1995-2022) study of institutional trust using exact Cumulative Link Ordered Logit, macro governance links, and 4-class Latent Class Analysis.',
        thumbnail: 'projects/world-value-survey/world-value-survey_thumb.webp',
        githubLink: 'https://github.com/r-a-j/World-Value-Survey',
        githubReadmeUrl: 'https://raw.githubusercontent.com/r-a-j/World-Value-Survey/main/README.md',
        techStack: ['Python', 'Ordered Logit', 'Latent Class Analysis', 'EM Algorithm', 'SciPy', 'NumPy', 'pandas', 'Matplotlib'],
        rating: 5,
        category: 'Statistics',
        year: 2025,
        language: 'Python',
        caseStudy: {
            context: 'TU Dortmund · Case Studies II (Applied Statistical Modeling)',
            role: 'Team of 4 · Prof. Paul Bürkner & Dr. Šimon Kucharský',
            subtitle:
                'Modeling public trust in government and state institutions across 66 Wave 7 nations (97,220 respondents) and 27 years of WVS time series (1995-2022) with exact Cumulative Link Ordered Logit, external governance indices, and model-based Latent Class Analysis.',
            metrics: [
                {
                    value: 'r = -0.53',
                    label: 'Critical Citizens Paradox',
                    detail: 'Across 61 Wave 7 nations, government trust falls with V-Dem Press Freedom (p = 1.2e-5), while Police trust rises with CPI (r = +0.50, p = 4.8e-5).',
                },
                {
                    value: 'OR = 0.35',
                    label: '2017 US Press Polarization',
                    detail: 'Strictly filtered USA Wave 7 Ordered Logit (n = 2,396, R² = 0.248, VIF 1.03-1.99): Press trust strongly lowers 2017 US executive trust (p = 3.9e-59).',
                },
                {
                    value: '1995-2022',
                    label: 'Divergent Trust Trends',
                    detail: 'USA Armed Forces stay 81-85% while Parties fall 19.9% -> 10.4% (LRT chi2 = 567.7); Germany rises 20% -> 43% while UK drops 32% -> 21%.',
                },
                {
                    value: '4-Class LCA',
                    label: 'Entropy = 0.844 (n = 12.6k)',
                    detail: 'Multi-start EM categorical mixture replaces K-means, separating Rule-of-Law Pragmatists (44.7%), Moderate (23.6%), Strong (12.9%), and Distrustors (18.7%).',
                },
            ],
            problem:
                'Cross-national survey data on institutional trust is inherently discrete and ordered (4-level confidence scales), yet applied analyses routinely distort it by collapsing ordinal categories into binary indicators, treating country IDs as numeric slopes, running Euclidean K-means on discrete items, or misreading reversed WVS coding (where raw 1 means "A great deal" and 4 means "None at all"). Separately, looking only at within-country demographics misses why citizens in open democracies report lower executive trust than citizens in less free regimes.',
            ownership:
                'Completed as a 4-person M.Sc. Case Study at TU Dortmund (Prof. Paul Bürkner, Dr. Šimon Kucharský, and Svenja Jedhoff, Winter Term 2024/25) covering USA determinants, G8 cross-national comparisons, 1995-2022 longitudinal trends, and citizen segmentation. I built the end-to-end unit-tested Python statistical pipeline in pure NumPy/SciPy: implementing exact Cumulative Link Ordered Logit (analytic gradient, exact Fisher Hessian, 3-cutpoint Proportional Odds checks, and valid VIF >= 1.0), integrating 66-country external governance indicators (World Bank, Transparency International, Freedom House, V-Dem), modeling covariate-adjusted longitudinal probability trajectories, and fitting multi-start EM Latent Class Analysis.',
            approachHeading: 'Ordinal Modeling, Macro Linkages & Latent Structure',
            approach: [
                {
                    label: '01 · Exact Ordered Logit & Audit',
                    title: 'Ascending Scale, Valid VIF & PO Check',
                    description:
                        'Reverse-coded all WVS confidence items consistently to 1 = None at all .. 4 = A great deal so positive log-odds always indicate higher trust. Strictly isolated the USA Wave 7 cohort (n = 2,396 complete / 2,596 total), anchored Education at Middle to avoid sparse-reference inflation (all VIFs in [1.03, 1.99]), and verified Proportional Odds across all three cumulative cutpoints (Y >= 2, Y >= 3, Y = 4).',
                },
                {
                    label: '02 · Joint G8 Model & Global Macro',
                    title: 'Categorical Dummies + 66-Nation Indices',
                    description:
                        'Accounted for exact Wave 7 G8 participation (6 countries, n = 13,914; France and Italy last participated in Wave 5) and fit a single pooled Ordered Logit with categorical Country fixed effects (Germany reference) and formal Country x Predictor LRTs. Linked 61-62 Wave 7 nations to cleaned World Bank GDP PPP, Transparency International CPI, Freedom House, and V-Dem Press Freedom indices.',
                },
                {
                    label: '03 · Multi-Decade Trends & EM LCA',
                    title: 'Delta-Method P(Y >= 3) & 4 Citizen Archetypes',
                    description:
                        'Modeled 1995-2022 WVS Time Series waves with explicit wave-year effects and delta-method 95% CIs for predicted P(High Trust >= 3) at fixed Age 45 / Income 5. Used multi-start EM Latent Class Analysis (K = 2..6) rather than Euclidean K-means across 8 discrete 4-level institutional trust items on 12,567 G8 respondents.',
                },
            ],
            resultsTable: {
                title: 'Wave 7 G8 Institutional Trust Profile, Macro Governance & LCA Archetype Shares',
                subtitle:
                    'Official WVS Wave 7 (v6.0): 6 G8 participating countries (France & Italy absent in Wave 7), macro indicators (n = 61-62 nations), and K = 4 LCA posterior shares (n = 12,567, Entropy = 0.844).',
                columns: ['G8 Nation (Year)', 'Gov. High Trust', 'Police / Courts High', 'V-Dem Press / CPI', 'C1 Distrustors', 'C2 Pragmatists', 'C3 Moderate / C4 Strong'],
                rows: [
                    {
                        cells: ['Germany (2018, n=1,484)', '45.5% (12.1% None)', '86.8% / 74.9%', '0.96 / 80', '11.3%', '41.9%', '32.0% / 14.8%'],
                        highlight: true,
                    },
                    {
                        cells: ['Canada (2020, n=4,018)', '48.3% (13.7% None)', '69.4% / 61.1%', '0.95 / 77', '14.2%', '40.3%', '32.3% / 13.2%'],
                    },
                    {
                        cells: ['Japan (2019, n=1,243)', '43.4% (10.9% None)', '81.7% / 85.6%', '0.85 / 73', '11.8%', '48.1%', '28.4% / 11.7%'],
                    },
                    {
                        cells: ['Russia (2017, n=1,745)', '54.8% (16.7% None)', '52.1% / 47.9%', '0.27 / 28', '26.3%', '32.0%', '24.7% / 17.0%'],
                        highlight: true,
                    },
                    {
                        cells: ['United States (2017, n=2,579)', '31.0% (30.7% None)', '69.0% / 57.6%', '0.89 / 69', '23.4%', '54.9%', '10.7% / 11.0%'],
                        highlight: true,
                    },
                    {
                        cells: ['United Kingdom (2022, n=2,574)', '22.8% (30.1% None)', '68.1% / 67.2%', '0.96 / 77', '24.2%', '49.1%', '15.0% / 11.6%'],
                    },
                ],
                footnote:
                    'Pooled 6-G8 Ordered Logit (n = 11,371 complete): Country FE LRT chi2(5) = 647.2 (p = 1.3e-137) and Country x Predictor Interaction LRT chi2(25) = 595.0 (p = 1.3e-109). Relative to Germany (OR = 1.0), fully adjusted government-trust odds are 1.94x Russia, 1.59x Canada, 1.00x Japan, 0.75x USA, and 0.39x UK. Global 61-country correlations: Government Trust vs. V-Dem Press Freedom r = -0.53 (p = 1.15e-5), Freedom House r = -0.40 (p = 0.0013), GDP PPP r = +0.03 (p = 0.83); Police Trust vs. CPI r = +0.50 (p = 4.79e-5), GDP PPP r = +0.40 (p = 0.0013).',
            },
            figuresHeading: 'Cross-National, Ordinal Regression, Longitudinal & LCA Diagnostics',
            figuresIntro:
                'Publication-grade figures generated directly by src/run_wvs_analysis.py from official WVS Wave 7 (v6.0) and Time Series (v5.0) releases. Click any figure to inspect full resolution.',
            figures: [
                {
                    src: 'projects/world-value-survey/g8-gov-trust-distribution.webp',
                    badge: 'Wave 7 · 6 G8 Nations',
                    title: 'Government Trust Distribution Across 6 G8 Wave 7 Nations',
                    caption:
                        'Ordered 4-level Government Trust on the ascending scale (None at all -> A great deal): Russia (54.8%), Canada (48.3%), Germany (45.5%), and Japan (43.4%) lead the USA (31.0%) and UK (22.8%), where >30% report "None at all".',
                    surface: 'light',
                    wide: true,
                },
                {
                    src: 'projects/world-value-survey/global-press-freedom-paradox.webp',
                    badge: '61 Nations · Critical Citizens',
                    title: 'V-Dem Press Freedom vs. Government Trust (r = -0.53)',
                    caption:
                        'Across 61 Wave 7 countries, higher press and expression freedom correlates negatively with sitting-government trust (p = 1.15e-05), reflecting open democratic scrutiny.',
                    surface: 'light',
                },
                {
                    src: 'projects/world-value-survey/global-cpi-police-trust.webp',
                    badge: '61 Nations · Rule of Law',
                    title: 'Anti-Corruption (CPI) vs. Police Trust (r = +0.50)',
                    caption:
                        'In direct contrast to executive trust, confidence in rule-of-law Police rises strongly with Transparency International CPI (p = 4.79e-05; Germany 86.8%, Japan 81.7% vs. Russia 52.1%).',
                    surface: 'light',
                },
                {
                    src: 'projects/world-value-survey/usa-ordered-logit-forest.webp',
                    badge: 'RQ1 · USA Ordered Logit',
                    title: 'USA Wave 7 Odds Ratios & Proportional Odds Audit',
                    caption:
                        'Strictly USA Ordered Logit (n = 2,396, R² = 0.248, VIF 1.03-1.99) with 3-cutpoint binary checks highlights sharp 2017 Press-vs-Government polarization (OR = 0.35, p = 3.9e-59).',
                    surface: 'light',
                },
                {
                    src: 'projects/world-value-survey/g8-country-fixed-effects.webp',
                    badge: 'RQ2 · Pooled G8 Model',
                    title: 'Joint 6-Country G8 Categorical Effects (Ref: Germany)',
                    caption:
                        'Pooled 6-G8 Ordered Logit (n = 11,371) contrasting demographic-adjusted vs. full institutional country ORs, backed by nested Country FE (chi2 = 647.2) and interaction (chi2 = 595.0) LRTs.',
                    surface: 'light',
                },
                {
                    src: 'projects/world-value-survey/usa-longitudinal-institutions.webp',
                    badge: 'RQ3 · USA 1995-2017',
                    title: 'USA Institutional Trust Trajectories (n = 8,819)',
                    caption:
                        'Covariate-adjusted P(High Trust >= 3) stays 81-85% for Armed Forces and 67-73% for Police while Parliament (35% -> 14.7%) and Political Parties (19.9% -> 10.4%) collapse.',
                    surface: 'light',
                },
                {
                    src: 'projects/world-value-survey/g8-longitudinal-government.webp',
                    badge: 'RQ3 · G8 1995-2022',
                    title: 'Cross-National G8 Government Trust Evolution',
                    caption:
                        'Predicted High Government Trust at Age 45 / Income 5 climbs in Germany (20% -> 43%), Canada, Japan, and Russia while declining in the USA (39% -> 26%) and UK (32% -> 21%).',
                    surface: 'light',
                },
                {
                    src: 'projects/world-value-survey/lca-citizen-profiles.webp',
                    badge: '4-Class EM LCA · Entropy 0.844',
                    title: 'Latent Class Analysis (LCA) Conditional Trust Profiles',
                    caption:
                        'Conditional P(High >= 3) and P("A great deal") in brackets across 8 discrete items cleanly separate Moderate ("Quite a lot") from Strong ("A great deal") institutional trustors.',
                    surface: 'light',
                },
                {
                    src: 'projects/world-value-survey/lca-country-archetype-mix.webp',
                    badge: '4-Class EM LCA · G8 Mix',
                    title: 'Citizen Archetype Composition Across 6 G8 Nations',
                    caption:
                        'USA (54.9%) and UK (49.1%) cluster in Rule-of-Law Pragmatists, Germany/Canada/Japan lead Moderate Trustors, and Russia splits bimodally between Distrustors (26.3%) and Strong Trustors (17.0%).',
                    surface: 'light',
                },
            ],
            takeaways: [
                'Splitting institutional trust into partisan/executive vs. rule-of-law domains resolves the global macro paradox: free press and democratic accountability encourage vocal executive skepticism (r = -0.53 with government trust), while clean governance strongly builds confidence in Police (r = +0.50) and Courts (r = +0.36).',
                'Within the 2017 USA Wave 7 cohort (n = 2,396, VIF 1.03-1.99), Ordered Logit coefficients capture acute partisan polarization: trusting The Press cut government-trust odds nearly threefold (OR = 0.35, p = 3.9e-59), while favoring a Strong Leader boosted them (OR = 1.40; Country interaction OR = 2.16 vs. Germany).',
                'Covariate-adjusted longitudinal probabilities (1995-2022) show no uniform global collapse of trust: US military and police trust held steady over 22 years while partisan branches eroded, and Germany, Canada, and Japan posted net gains in government trust while the USA and UK fell.',
                'Model-based 4-class EM Latent Class Analysis demonstrates why keeping all four ordinal levels matters: collapsing "Quite a lot" and "A great deal" into a binary indicator would erase the clear divide between measured democratic trustors (Germany/Canada/Japan) and high-intensity polarized trustors (Russia).',
            ],
        },
    },
    {
        id: 'regression-analysis',
        title: 'Multiple Linear Regression Analysis',
        description: 'Anthropometric stature modeling (n = 424 adults) via exact QR OLS, exhaustive 2,047-subset AIC/BIC selection, exact PRESS LOOCV, VIF collinearity analysis, and HC3 robust residual diagnostics.',
        thumbnail: 'projects/regression-analysis/regression-analysis_thumb.webp',
        githubLink: 'https://github.com/r-a-j/Regression-Analysis',
        githubReadmeUrl: 'https://raw.githubusercontent.com/r-a-j/Regression-Analysis/main/README.md',
        techStack: ['Python', 'Linear Regression', 'Best Subset Selection', 'HC3 Robust SE', 'VIF', 'SciPy', 'NumPy', 'Matplotlib'],
        rating: 5,
        category: 'Statistics',
        year: 2023,
        language: 'Python',
        caseStudy: {
            context: 'TU Dortmund · Introductory Case Studies (Report 3)',
            role: 'Individual Report · Prof. Dr. Jörg Rahnenführer & Dr. Franziska Kappenberg',
            subtitle:
                'Modeling adult human height from 11 anthropometric body measurements (n = 424) using exact QR OLS, exhaustive evaluation of all 2,047 predictor subsets, collinearity-aware volume interpretation, and HC3 heteroscedasticity-robust inference.',
            metrics: [
                {
                    value: 'R² = 0.797',
                    label: 'Final BIC Model (k = 6)',
                    detail: 'Explains 79.7% of adult height variance (Adj. R² = 0.794, RSE = 4.26 cm) using Sex, Weight, Belly, Biceps, Thigh, and Calf.',
                },
                {
                    value: '2,047',
                    label: 'Exhaustive Subsets Audited',
                    detail: 'Evaluated all 2^11 - 1 non-empty OLS models across BIC, AIC, Mallows Cp, Adjusted R², exact PRESS LOOCV, and 10-fold CV.',
                },
                {
                    value: '4.31 cm',
                    label: 'Exact LOOCV PRESS RMSE',
                    detail: 'Parsimonious k = 6 BIC model beats the full 11-predictor model out of sample (4.31 cm vs. 4.33 cm; 10-fold CV = 4.32 cm).',
                },
                {
                    value: 'W = 0.995',
                    label: 'Gaussian & HC3 Verified',
                    detail: 'Shapiro-Wilk p = 0.179 and max Cook D = 0.075 confirm normality and zero distortion; all 6 terms stay p <= 3.6e-5 under HC3 SEs.',
                },
            ],
            problem:
                'Predicting human height from correlated body circumferences and body mass presents a classic multicollinearity and interpretability challenge: Weight correlates at r = 0.87-0.91 with Chest, Belly, and Biceps. Including every available measurement inflates variance (max VIF = 17.88) and slightly hurts out-of-sample accuracy, while unexamined sign flips on circumferences can easily be misread without tying the conditional slopes back to 3D body geometry.',
            ownership:
                'Completed as an individual report for Introductory Case Studies (Winter Semester 2022/23, Department of Statistics, TU Dortmund University). Implemented the exact QR OLS engine in pure NumPy/SciPy matching R stats::lm()/AIC()/BIC() conventions, exhaustive 2,047-model best subset search, analytic PRESS LOOCV and 10-fold cross-validation, exact VIF computation, Koenker Breusch-Pagan testing, MacKinnon-White HC3 robust standard errors, Shapiro-Wilk normality checks, and unit tests.',
            approachHeading: 'Exact Subset Search, Collinearity & Diagnostic Rigor',
            approach: [
                {
                    label: '01 · QR OLS & Correlation Structure',
                    title: 'Mapping Anthropometric Coupling',
                    description:
                        'Audited all 424 adults (193 males averaging 177.8 cm; 231 females averaging 165.1 cm; 0.1 cm / 0.1 kg precision) and quantified pairwise correlations. Weight (r = 0.73), Wrist (r = 0.69), and Sex (r = 0.68) carry the strongest marginal height signal, whereas Age (r = 0.06 across ages 18-40) adds no linear information.',
                },
                {
                    label: '02 · Exhaustive Best Subset Selection',
                    title: 'BIC Parsimony vs. AIC & Full Models',
                    description:
                        'Scored every non-empty combination among all 2,047 subsets via exact QR factorization. BIC selects a clean 6-predictor model (BIC = 2474.51, LOOCV = 4.312 cm, max VIF = 12.64). Adding Chest and Wrist for the AIC optimum (k = 8) trims LOOCV error by only 0.016 cm while lifting max VIF to 15.51; keeping all 11 variables degrades LOOCV to 4.328 cm.',
                },
                {
                    label: '03 · Residual Audit & HC3 Verification',
                    title: 'Handling Mild Heteroscedasticity Honestly',
                    description:
                        'Checked standardized residuals against fitted height, normal quantiles, leverage (max 0.087), and Cook distance (max 0.075). Because Koenker Breusch-Pagan flagged mild variance growth (LM = 26.41, df = 6, p = 0.0002), all 6 parameter tests and confidence intervals were cross-checked with MacKinnon-White HC3 robust SEs.',
                },
            ],
            resultsTable: {
                title: 'Exhaustive Best Subset Comparison on Adult Height (n = 424)',
                subtitle:
                    'Exact QR OLS results matching R stats::lm(), AIC(), and BIC() conventions with analytic PRESS LOOCV and 10-fold CV.',
                columns: ['Model', 'k', 'R² / Adj. R²', 'RSE (cm)', 'LOOCV / 10-Fold CV', 'AIC / BIC', 'Max VIF'],
                rows: [
                    {
                        cells: ['Full Model (All Predictors)', '11', '0.8009 / 0.7956', '4.25', '4.33 / 4.34 cm', '2443.9 / 2496.5', '17.88'],
                    },
                    {
                        cells: ['Best AIC (+ Chest, Wrist)', '8', '0.8004 / 0.7966', '4.24', '4.30 / 4.30 cm', '2438.8 / 2479.3', '15.51'],
                    },
                    {
                        cells: ['Best BIC (Final Model)', '6', '0.7970 / 0.7941', '4.26', '4.31 / 4.32 cm', '2442.1 / 2474.5', '12.64'],
                        highlight: true,
                    },
                ],
            },
            figures: [
                {
                    src: 'projects/regression-analysis/correlation-heatmap.webp',
                    badge: 'Exploratory Audit',
                    title: 'Pairwise Correlation Matrix (Height & 11 Covariates)',
                    caption:
                        'Tight coupling between Weight, Chest, Belly, and Biceps (r = 0.87-0.91) explains severe VIF inflation in the full 11-predictor model, while Age shows near-zero correlation (r = 0.06).',
                    surface: 'light',
                },
                {
                    src: 'projects/regression-analysis/best-subset-selection.webp',
                    badge: '2,047 Models',
                    title: 'Exhaustive Best Subset Selection (BIC vs. AIC & LOOCV)',
                    caption:
                        'Information criteria and exact LOOCV PRESS RMSE drop steeply through k = 6 (BIC optimum: Sex, Weight, Belly, Biceps, Thigh, Calf), then flatten with negligible gain at k = 8 (AIC).',
                    surface: 'light',
                },
                {
                    src: 'projects/regression-analysis/bic-coefficients-forest.webp',
                    badge: 'HC3 95% CIs · VIF',
                    title: 'BIC Model Standardized Effects & Volume Suppression',
                    caption:
                        'Holding Weight constant (+1.42 cm/kg, VIF 12.6), all four body circumferences flip strongly negative (Belly -0.73, Biceps -1.11, Thigh -0.60, Calf -0.53 cm/cm) under 3D volume geometry.',
                    surface: 'light',
                },
                {
                    src: 'projects/regression-analysis/actual-vs-predicted-height.webp',
                    badge: 'Predictive Fit',
                    title: 'Observed vs. Predicted Adult Height by Sex (n = 424)',
                    caption:
                        'The 6-predictor BIC model tracks adult stature cleanly across female (mean 165.1 cm) and male (mean 177.8 cm) cohorts with R² = 0.797 and ±8.4 cm 95% residual spread.',
                    surface: 'light',
                },
                {
                    src: 'projects/regression-analysis/residuals-vs-fitted.webp',
                    badge: 'Variance Audit',
                    title: 'Standardized Residuals vs. Fitted Values & Breusch-Pagan',
                    caption:
                        'The flat decile smoother confirms mean-function linearity; mild variance widening flagged by Breusch-Pagan (LM = 26.41, p = 0.0002) is addressed with HC3 robust SEs.',
                    surface: 'light',
                },
                {
                    src: 'projects/regression-analysis/residual-qq-plot.webp',
                    badge: 'Normality & Influence',
                    title: 'Normal Q-Q Plot & Cook Distance Influence Check',
                    caption:
                        'Standardized residuals remain tightly inside the 95% Gaussian envelope (Shapiro-Wilk W = 0.9949, p = 0.179) with low maximum Cook distance (0.0752 << 0.5).',
                    surface: 'light',
                },
            ],
            takeaways: [
                'Physical volume suppression explains the dramatic sign reversal: Belly, Biceps, Thigh, and Calf correlate positively with Height marginally (r = 0.14-0.59) but turn strongly negative once Weight is held fixed because packing fixed body mass into wider cross-sections requires a shorter stature.',
                'Exhaustive evaluation of all 2,047 subsets shows diminishing returns past k = 6: the BIC-optimal model matches out-of-sample LOOCV accuracy (4.31 cm) while trimming 5 redundant predictors and reducing max VIF from 17.88 to 12.64.',
                'The final BIC equation (Height = 213.72 + 6.61*Male + 1.42*Weight - 0.73*Belly - 1.11*Biceps - 0.60*Thigh - 0.53*Calf) preserves a +6.61 cm conditional male height offset even after adjusting for mass and four circumferences.',
                'Formal diagnostic testing caught mild heteroscedasticity (Breusch-Pagan LM = 26.41, p = 0.0002) despite clean normality (Shapiro-Wilk p = 0.179) and zero influential points (max Cook D = 0.075); verifying inference with MacKinnon-White HC3 robust SEs confirmed every predictor remains highly significant (p <= 3.6e-5).',
            ],
        },
    },
    {
        id: 'comparison-multiple-distributions',
        title: 'Statistical Comparison of Multiple Distributions',
        description: 'Multi-group hypothesis testing of Roma 2022 women 200m swimming semifinals using One-Way ANOVA, Welch ANOVA, Kruskal-Wallis, Holm-Bonferroni vs. Bonferroni FWER control, and exact 128-assignment deduplication sensitivity.',
        thumbnail: 'projects/comparing-multiple-distributions/comparing-multiple-distributions_thumb.webp',
        githubLink: 'https://github.com/r-a-j/Comparison-of-multiple-distributions',
        githubReadmeUrl: 'https://raw.githubusercontent.com/r-a-j/Comparison-of-multiple-distributions/main/README.md',
        techStack: ['Python', 'ANOVA', 'Welch ANOVA', 'Kruskal-Wallis', 'Holm-Bonferroni', 'SciPy', 'NumPy', 'Matplotlib'],
        rating: 5,
        category: 'Statistics',
        year: 2022,
        language: 'Python',
        caseStudy: {
            context: 'TU Dortmund · Introductory Case Studies (Report 2)',
            role: 'Individual Report · Prof. Dr. Jörg Rahnenführer & Dr. Franziska Kappenberg',
            subtitle:
                'Comparing women 200m semifinal swimming times across five strokes at the 2022 European Aquatics Championships in Rome (n = 80 starts, 73 athletes), resolving dual-event cross-group dependence via single-event inference and an exact 2^7 = 128 deduplication audit.',
            metrics: [
                {
                    value: 'F = 376.3',
                    label: 'Global ANOVA (ω² = 0.958)',
                    detail: 'Stroke accounts for 95.8% of 200m time variance (p = 3.1e-42; Welch F = 530.4, p = 6.4e-27; Kruskal-Wallis H = 56.0, p = 2.0e-11).',
                },
                {
                    value: '26.96 s',
                    label: 'Freestyle vs. Breaststroke',
                    detail: 'Mean times span from Freestyle (119.36 s, n = 15) to Breaststroke (146.31 s, n = 14; Hedges g = 17.1), while Backstroke and Butterfly overlap.',
                },
                {
                    value: 'Holm vs. Bonf',
                    label: 'Butterfly vs. Medley Edge',
                    detail: 'At +2.98 s (raw Student p = 0.0051, MWU p = 0.0084), Bonferroni fails (> 0.05) while step-down Holm rejects cleanly (p = 0.010 / 0.017).',
                },
                {
                    value: '128 / 128',
                    label: 'Exact Deduplication Audit',
                    detail: 'Across all 2^7 = 128 independent n = 73 assignments, Holm rejects Butterfly vs. Medley in 95-100% vs. just 10-27% under Bonferroni.',
                },
            ],
            problem:
                'Official 200m semifinal tables from the 2022 European Aquatics Championships contain 80 starts across 5 strokes, but 7 athletes competed in two categories (6 pairing Individual Medley with a specialty stroke), violating the independence assumption of ANOVA and two-sample tests. Running all 10 unadjusted pairwise tests also inflates the Family-Wise Error Rate to 40.1%, while Butterfly displays 3.4x larger variance than Medley.',
            ownership:
                'Completed as an individual report for Introductory Case Studies (Winter Semester 2022/23, Department of Statistics, TU Dortmund University). Implemented the exact multi-group inference package in NumPy/SciPy covering assumption testing (per-group and residual Shapiro-Wilk, Brown-Forsythe Levene, Bartlett), Classical ANOVA, Welch ANOVA, Kruskal-Wallis, pairwise Student/Welch/Mann-Whitney contrasts with Bonferroni, Holm-Bonferroni, and Benjamini-Hochberg adjustments, plus exact 2^7 = 128 deduplication enumeration and unit tests.',
            approachHeading: 'Independence Audit, Multi-Test Triangulation & FWER Power',
            approach: [
                {
                    label: '01 · Independence & Assumptions',
                    title: 'Single-Event Cohort & Unified Diagnostics',
                    description:
                        'Identified all 7 dual-event swimmers (14 starts) and established the permutation-invariant single-event cohort (n = 66) for unbiased primary inference. Verified normality across all 5 strokes (Shapiro-Wilk p in [0.086, 0.497]; pooled residual p = 0.129) and tested variance homogeneity (Brown-Forsythe Levene p = 0.274, Bartlett p = 0.141) while noting Butterfly wider dispersion (SD = 2.72 s vs. 1.47-1.85 s).',
                },
                {
                    label: '02 · Global & Pairwise Inference',
                    title: 'Parametric, Robust & Rank-Based Alignment',
                    description:
                        'Triangulated Classical One-Way ANOVA with Welch heteroscedastic ANOVA and Kruskal-Wallis, then ran all 10 pairwise contrasts via Student t, Welch t, and Mann-Whitney U with Hedges g effect sizes and 95% Welch CIs. Eight pairs separate overwhelmingly (p_bonf <= 0.0076) and Backstroke vs. Butterfly shows no difference (p = 0.742).',
                },
                {
                    label: '03 · Exact 128-Assignment FWER Audit',
                    title: 'Demonstrating Holm Step-Down Dominance',
                    description:
                        'Enumerated all 2^7 = 128 ways to keep one swim per dual-event athlete (n = 73) to test sensitivity to deduplication rules. On the decisive Butterfly vs. Medley pair, Bonferroni (x10) becomes unstable (rejecting in only 27.3% of Welch, 26.6% of Student, and 10.2% of MWU assignments), whereas step-down Holm-Bonferroni (x2) rejects cleanly in 100%, 100%, and 95.3% while maintaining identical strong FWER <= 5% control.',
                },
            ],
            resultsTable: {
                title: 'Global & Pivotal Pairwise Results on Roma 2022 Women 200m Semifinals',
                subtitle:
                    'Primary strictly independent single-event cohort (n = 66) alongside exact 2^7 = 128 one-per-swimmer sensitivity rates (n = 73, alpha = 0.05).',
                columns: ['Comparison / Test', 'Effect / Stat', 'Raw p', 'Bonferroni p', 'Holm p', '128-Dedup Bonf / Holm'],
                rows: [
                    {
                        cells: ['Global ANOVA (5 Strokes)', 'F(4, 61) = 376.3 (ω² = 0.958)', '3.10e-42', '-', '-', '100% / 100% (128/128)'],
                        highlight: true,
                    },
                    {
                        cells: ['Global Welch / Kruskal-Wallis', 'F_W = 530.4 / H = 56.0', '6.4e-27 / 2.0e-11', '-', '-', '100% / 100% (128/128)'],
                    },
                    {
                        cells: ['8 Separated Pairs (e.g. Med-Back)', '+3.28 to +26.96 s (g = 1.9-17.1)', '<= 1.25e-4', '<= 0.0012', '<= 0.0004', '100% / 100% (128/128)'],
                    },
                    {
                        cells: ['Medley - Butterfly (Student t)', '+2.98 s (g = 1.27)', '0.0051', '0.0508 (NS)', '0.0102 (Sig)', '26.6% / 100.0%'],
                        highlight: true,
                    },
                    {
                        cells: ['Medley - Butterfly (Welch / MWU)', '+2.98 s (var ratio 3.4x)', '0.0032 / 0.0084', '0.0318 / 0.0840', '0.0064 / 0.0168', '27.3% / 100% | 10.2% / 95.3%'],
                    },
                    {
                        cells: ['Butterfly - Backstroke (Null Pair)', '+0.30 s (g = 0.12)', '0.7424', '1.0000', '0.7424', '0.0% / 0.0% (0/128)'],
                    },
                ],
            },
            figures: [
                {
                    src: 'projects/comparing-multiple-distributions/stroke-distributions.webp',
                    badge: 'Stroke Distributions',
                    title: 'Women 200m Semifinal Times Across Five Strokes (Roma 2022)',
                    caption:
                        'Single-event athletes (n = 66, filled) and dual-event entries (14 swims from 7 athletes, diamonds) reveal a 27 s spread from Freestyle to Breaststroke and widest variance in Butterfly.',
                    surface: 'light',
                },
                {
                    src: 'projects/comparing-multiple-distributions/dual-swimmer-profiles.webp',
                    badge: 'Independence Audit',
                    title: '7 Dual-Event Semifinalists Across Paired Categories',
                    caption:
                        'Six of the seven dual-entry swimmers paired 200m Individual Medley with a specialty stroke (Backstroke, Butterfly, Breaststroke, or Freestyle), directly linking those groups in raw data.',
                    surface: 'light',
                },
                {
                    src: 'projects/comparing-multiple-distributions/normality-and-variance-qq.webp',
                    badge: 'Assumption Audit',
                    title: 'Unified Normal Q-Q & Homoscedasticity Audit (n = 66)',
                    caption:
                        'Within-stroke standardized residuals stay cleanly inside the 95% Gaussian envelope (all 5 Shapiro-Wilk p >= 0.086; Levene p = 0.274; Bartlett p = 0.141) despite a 3.4x Butterfly-to-Medley variance ratio.',
                    surface: 'light',
                },
                {
                    src: 'projects/comparing-multiple-distributions/pairwise-differences-ci.webp',
                    badge: '10 Pairwise Contrasts',
                    title: 'Pairwise Mean Differences, 95% Welch CIs & Hedges g',
                    caption:
                        'Eight stroke pairs separate decisively (g = 1.9 to 17.1), Backstroke vs. Butterfly overlaps zero (+0.30 s, p = 0.74), and Medley vs. Butterfly (+2.98 s) sits directly on the multiple-testing boundary.',
                    surface: 'light',
                },
                {
                    src: 'projects/comparing-multiple-distributions/multiple-testing-comparison.webp',
                    badge: 'FWER Control',
                    title: 'Unadjusted vs. Holm-Bonferroni vs. Bonferroni on Closest Pairs',
                    caption:
                        'With 8 dominant contrasts already rejected, Holm step-down tests Butterfly vs. Medley at multiplier x2 (p = 0.010 Student, 0.017 MWU), whereas rigid Bonferroni (x10) pushes both past alpha = 0.05.',
                    surface: 'light',
                },
                {
                    src: 'projects/comparing-multiple-distributions/deduplication-sensitivity-128.webp',
                    badge: 'Exact 2^7 = 128 Audit',
                    title: 'Sensitivity Across All 128 One-Per-Swimmer Deduplications',
                    caption:
                        'Enumerating every possible n = 73 independent assignment shows single-step Bonferroni flips decisions by row-selection order (10-27% reject), while Holm stays consistent (95-100% reject).',
                    surface: 'light',
                },
            ],
            takeaways: [
                'Swimming discipline explains 95.8% of 200m semifinal time variance (ANOVA F = 376.3, p = 3.1e-42; Welch F = 530.4; Kruskal-Wallis H = 56.0), spanning 26.96 s from Freestyle (119.36 s) to Breaststroke (146.31 s).',
                'Seven dual-event semifinalists (6 pairing Individual Medley with a specialty stroke) break cross-group independence; combining an unbiased single-event primary sample (n = 66) with exact enumeration of all 2^7 = 128 one-per-swimmer (n = 73) assignments removes arbitrary row-order bias.',
                'Butterfly vs. Medley (+2.98 s, g = 1.27) provides a textbook real-data contrast between Bonferroni and Holm-Bonferroni: both guarantee strong FWER <= 0.05, yet Holm step-down multiplier (x2 after 8 huge rejections) preserves detection power where Bonferroni (x10) fails on Student t (0.0508) and Mann-Whitney U (0.0840).',
                'Backstroke (131.38 s) and Butterfly (131.68 s) are statistically indistinguishable (+0.30 s, p = 0.742) across every test and all 128 deduplication assignments, though Butterfly shows 3.4x higher time variance across semifinalists.',
            ],
        },
    },
    {
        id: 'descriptive-analysis',
        title: 'Descriptive Demographic Analysis',
        description: 'Exploratory demographic analysis of life expectancy and infant mortality across 227 countries (2001 vs. 2021 U.S. Census IDB), featuring sex longevity gaps, 21-subregion variance decomposition (η² = 64.8%), and 20-year convergence.',
        thumbnail: 'projects/descriptive-analysis/descriptive-analysis_thumb.webp',
        githubLink: 'https://github.com/r-a-j/Descriptive-Analysis',
        githubReadmeUrl: 'https://raw.githubusercontent.com/r-a-j/Descriptive-Analysis/master/README.md',
        techStack: ['Python', 'EDA', 'Variance Decomposition', 'Convergence Analysis', 'pandas', 'SciPy', 'NumPy', 'Matplotlib'],
        rating: 5,
        category: 'Analytics',
        year: 2022,
        language: 'Python',
        caseStudy: {
            context: 'TU Dortmund · Introductory Case Studies (Report 1)',
            role: 'Individual Report · Prof. Dr. Jörg Rahnenführer & Dr. Franziska Kappenberg',
            subtitle:
                'Quantifying global distributions, sex longevity gaps, bivariate mortality coupling, 21-subregion homogeneity versus heterogeneity, and 20-year catch-up convergence across 227 countries in the U.S. Census Bureau International Data Base (2001 vs. 2021).',
            metrics: [
                {
                    value: '227 Nations',
                    label: '2021 Global Scope',
                    detail: 'Complete 2021 coverage across 5 regions & 21 subregions (median LE 75.6 yr, IMR 12.6/1,000); 221 matched pairs for 2001-2021.',
                },
                {
                    value: 'r = -0.905',
                    label: 'IMR vs. Life Expectancy',
                    detail: 'Tight convex inverse coupling (Spearman rho = -0.893; Female r = -0.913 vs. Male r = -0.883; Male-Female LE r = +0.971).',
                },
                {
                    value: 'η² = 64.8%',
                    label: 'Between-Subregion Share',
                    detail: 'Nearly two-thirds of global variance in both LE (64.8%) and IMR (64.2%) lies between the 21 subregions rather than within.',
                },
                {
                    value: '-28.2% SD',
                    label: '20-Year Convergence',
                    detail: '218/221 countries gained longevity (mean +5.78 yr; beta-convergence r = -0.842); IMR dispersion fell -42.5% (r = -0.936).',
                },
            ],
            problem:
                'Cross-national demographic indicators are strongly skewed (infant mortality skewness = +1.56 pulls the mean 61% above the median) and hierarchically nested across 5 regions and 21 subregions. Summarizing global health with unstratified averages hides both massive geographic clustering and stark within-subregion divides, while unexamined missing baseline records (6 countries missing in 2001) can bias 20-year comparisons.',
            ownership:
                'Completed as an individual report for Introductory Case Studies (Winter Semester 2022/23, Department of Statistics, TU Dortmund University). Built the reproducible Python analytics pipeline covering robust and parametric distributional summaries, dual Pearson/Spearman correlation matrices, exact sum-of-squares variance decomposition across all 21 subregions, explicit 2001 missingness auditing, paired 2001-to-2021 sigma- and beta-convergence metrics, and unit tests.',
            approachHeading: 'Robust EDA, Subregion Decomposition & 20-Year Convergence',
            approach: [
                {
                    label: '01 · Distributions & Sex Gap',
                    title: 'Skewness-Aware Summaries (2021)',
                    description:
                        'Paired mean/SD with median/IQR across all 227 nations to handle left-skewed life expectancy (-0.73) and right-skewed infant mortality (+1.56). Quantified the Female-minus-Male gap (+5.11 yr mean; females outlive males in 226/227 nations, peaking at +11.4 yr in Russia with Montserrat -2.1 yr as sole reversal).',
                },
                {
                    label: '02 · Correlation & Subregion Variance',
                    title: 'Exact 21-Subregion Homogeneity Audit',
                    description:
                        'Paired Pearson r (-0.905) with Spearman rho (-0.893) to capture the non-linear convex drop in IMR vs. LE. Decomposed total variance into between-subregion (η² = 64.8% LE, 64.2% IMR) vs. within-subregion shares, contrasting ultra-tight Western Europe (LE IQR 0.8 yr, IMR IQR 0.2) against heterogeneous Eastern Asia (LE IQR 7.5 yr) and South-Eastern Asia (IMR IQR 23.3, exceeding global IQR).',
                },
                {
                    label: '03 · Paired 20-Year Trajectories',
                    title: 'Catch-Up Convergence & 2021 Shocks',
                    description:
                        'Explicitly isolated the 6 countries missing 2001 records (Libya, Puerto Rico, South Sudan, Sudan, Syria, United States) to track 221 matched pairs. Documented massive Sub-Saharan catch-up (Zambia +20.0 yr, Uganda +18.9 yr, Zimbabwe +18.5 yr; Rwanda IMR -72.6) alongside the only 3 longevity declines (Mexico -2.2 yr, Peru -1.9 yr, Venezuela -0.2 yr).',
                },
            ],
            resultsTable: {
                title: '20-Year Demographic Shift & Global Convergence Summary (2001 vs. 2021)',
                subtitle:
                    'Matched-country longitudinal analysis (n = 221 pairs excluding 6 nations missing 2001 IDB baselines) plus 2021 between-subregion variance shares (n = 227).',
                columns: ['Indicator', '2001 Median', '2021 Median', 'Mean 20-Yr Delta', 'Global SD Shift', 'Improved', 'Beta-Conv. r'],
                rows: [
                    {
                        cells: ['Life Expectancy, Both (yr)', '71.54', '75.56', '+5.78 yr', '9.58 -> 6.88 (-28.2%)', '218 / 221 (98.6%)', '-0.842'],
                        highlight: true,
                    },
                    {
                        cells: ['Life Expectancy, Males (yr)', '68.78', '72.99', '+5.58 yr', '9.18 -> 6.71 (-26.9%)', '218 / 221 (98.6%)', '-0.814'],
                    },
                    {
                        cells: ['Life Expectancy, Females (yr)', '74.06', '78.36', '+5.97 yr', '10.14 -> 7.17 (-29.3%)', '218 / 221 (98.6%)', '-0.859'],
                    },
                    {
                        cells: ['Infant Mortality (per 1,000)', '20.74', '12.58', '-14.85', '33.20 -> 19.10 (-42.5%)', '215 / 221 (97.3%)', '-0.936'],
                        highlight: true,
                    },
                ],
            },
            figures: [
                {
                    src: 'projects/descriptive-analysis/distributions-2021-le-sex-gap.webp',
                    badge: 'Task 1 · Sex Gap',
                    title: '2021 Life Expectancy Distributions by Sex (n = 227)',
                    caption:
                        'Both sexes follow left-skewed distributions with a +5.4 yr median female advantage (226/227 countries; widest in Russia +11.4 yr, sole reversal in Montserrat -2.1 yr).',
                    surface: 'light',
                },
                {
                    src: 'projects/descriptive-analysis/infant-mortality-distribution-2021.webp',
                    badge: 'Task 1 · Skewness',
                    title: '2021 Infant Mortality Rate Distribution (Skew = +1.56)',
                    caption:
                        'An extreme right tail (Afghanistan 106.8, Somalia 88.0, CAR 84.2 vs. Slovenia 1.5) pulls the global mean (20.25) 61% above the median (12.58 per 1,000).',
                    surface: 'light',
                },
                {
                    src: 'projects/descriptive-analysis/le-vs-imr-correlation-2021.webp',
                    badge: 'Task 2 · Correlation',
                    title: 'Infant Mortality vs. Life Expectancy Convex Coupling (2021)',
                    caption:
                        'Strong inverse correlation (Pearson r = -0.905, Spearman rho = -0.893) shows steep early longevity gains as IMR falls toward 10, followed by adult-health dispersion below IMR 10.',
                    surface: 'light',
                },
                {
                    src: 'projects/descriptive-analysis/subregion-imr-dispersion-2021.webp',
                    badge: 'Task 3 · IMR Spread',
                    title: '21-Subregion Median IMR vs. Within-Subregion IQR (2021)',
                    caption:
                        'Between-subregion variance explains 64.2% of IMR spread: Western and Northern Europe cluster tightly (IQR 0.2-1.4), while South-Eastern Asia (IQR 23.3) exceeds the entire global IQR.',
                    surface: 'light',
                },
                {
                    src: 'projects/descriptive-analysis/subregion-homogeneity-2021.webp',
                    badge: 'Task 3 · 21 Subregions',
                    title: 'All 21 Subregions Ranked by 2021 Median Life Expectancy (η² = 64.8%)',
                    caption:
                        'Subregion medians span 20.9 years from Middle Africa (61.7 yr) to Australia/NZ (82.6 yr) and Western Europe (82.4 yr), with narrow internal spread in Europe/Oceania vs. wide Eastern Asia (IQR 7.5 yr) and Western Africa (7.2 yr).',
                    surface: 'light',
                    wide: true,
                },
                {
                    src: 'projects/descriptive-analysis/convergence-2001-2021.webp',
                    badge: 'Task 4 · 2001 -> 2021',
                    title: '20-Year Global Longevity Beta-Convergence (n = 221 Matched Nations)',
                    caption:
                        'Countries with the lowest 2001 baselines posted the sharpest gains (Zambia +20.0 yr, Uganda +18.9 yr, Zimbabwe +18.5 yr; r = -0.842), cutting global SD by 28.2% with only 3 declines (Mexico, Peru, Venezuela).',
                    surface: 'light',
                    wide: true,
                },
            ],
            takeaways: [
                'Heavy distributional skew makes robust location and spread indispensable: 2021 infant mortality skewness (+1.56) pulls the global mean (20.25) 61% above the median (12.58 per 1,000), while life expectancy spans 36.15 years from Afghanistan (53.25 yr) to Monaco (89.40 yr).',
                'Females outlive males in 226 of 227 nations (+5.11 yr mean gap), with post-Soviet Eastern Europe showing the steepest male mortality penalty (Russia +11.44 yr, Belarus +11.14 yr, Lithuania +11.06 yr).',
                'Exact sum-of-squares variance decomposition shows 64.8% of life expectancy variance and 64.2% of infant mortality variance lie between the 21 subregions (vs. 51-52% across 5 broad regions), while flagging wide internal heterogeneity inside Eastern Asia (LE IQR 7.5 yr) and South-Eastern Asia (IMR IQR 23.3).',
                'Across all 221 countries matched between 2001 and 2021 (after auditing 6 missing 2001 baselines), global health converged sharply: life expectancy SD dropped 28.2% (r = -0.842) and infant mortality SD fell 42.5% (r = -0.936), driven by +18-20 yr gains in Zambia, Uganda, and Zimbabwe, with only Mexico, Peru, and Venezuela declining in 2021.',
            ],
        },
    },
];
