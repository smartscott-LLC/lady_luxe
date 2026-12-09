import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Sparkles,
  Wand2,
  Layers,
  Target,
  Calendar,
  Briefcase,
  Plus,
  Trash2,
  ExternalLink,
  RefreshCw,
  Download,
  Copy,
  Check,
  Upload,
  TrendingUp,
  DollarSign,
  BarChart3,
  Eye,
  Globe,
  Play,
  Pause,
  Search,
  Send,
  X,
  Zap,
  ShieldCheck,
  Image as ImageIcon,
  Video,
  FileText,
  Languages,
  Crown,
  Menu,
  Sliders,
  Activity,
  Radio,
  Code,
  Key,
  Plug,
  AlertCircle,
  Cpu,
  Volume2,
  Film,
  Palette,
  Mic,
  Music,
  Square,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

// ============================================================================
// DEFAULT SEED DATA (Lady Luxe Atelier — ladyluxeclub.com + Personal Site)
// ============================================================================
const INITIAL_BRANDS = [
  {
    id: 'brand-lady-luxe',
    name: 'Lady Luxe Atelier',
    website: 'https://ladyluxeclub.com',
    productsUrl: 'https://ladyluxeclub.com/products',
    ensemblesUrl: 'https://ladyluxeclub.com/ensembles',
    sitemapUrl: 'https://ladyluxeclub.com/sitemap.xml',
    pixelName: 'ladyluxe',
    pixelId: '2270741986825617',
    pixelStatus: 'Alive & Hot',
    industry: 'Maison de Couture · Luxury Lingerie & Evening Intimates',
    tagline:
      'A maison de couture for the midnight hours. Elegance not extravagance, inclusive not exclusive. You deserve to be seen.',
    tone: 'Maison de couture, poised, intimate, editorial luxury, garnet silk & gold craftsmanship, inclusive and empowering',
    audience:
      'Discerning women and luxury gift shoppers seeking composed, numbered ensembles and elevated evening intimates rather than generic catalog pieces.',
    primaryColor: '#D4AF37',
    accentColor: '#8B1E3F',
    products: [
      {
        id: 'll-ens-midnight-couture',
        name: 'The Midnight Couture 3-Piece Ensemble',
        price: '$204.98',
        category: 'Featured Ensemble',
        url: 'https://ladyluxeclub.com/ensembles',
        description:
          '3-piece ensemble composed by the house from The Midnight Collection. Styled as one cohesive evening gesture, numbered on release and entered in the house archive.',
        offer: 'Join The Circle (Free) for Early Access & Private Pricing',
        imageBase64: null,
        imageMime: null,
      },
      {
        id: 'll-ens-royal-velvet',
        name: 'The Royal Velvet & Vintage Lace 3-Piece Ensemble',
        price: '$139.98',
        category: 'Featured Ensemble',
        url: 'https://ladyluxeclub.com/ensembles',
        description:
          '3-piece house-composed ensemble pairing rich velvet textures with intricate vintage lace. Numbered on release and shipped as a complete styled set.',
        offer: 'Numbered Release · Ships as One Composed Order',
        imageBase64: null,
        imageMime: null,
      },
      {
        id: 'll-ens-monochrome',
        name: 'The Monochrome Noir & Ivory 4-Piece Ensemble',
        price: '$130.98',
        category: 'Featured Ensemble',
        url: 'https://ladyluxeclub.com/ensembles',
        description:
          '4-piece contrast ensemble in noir and ivory, composed by the house for rooms with low light and long memories.',
        offer: 'Complete 4-Piece Composed Look',
        imageBase64: null,
        imageMime: null,
      },
      {
        id: 'll-ens-garnet',
        name: 'The Garnet Ensemble',
        price: '$125.50',
        category: 'Featured Ensemble',
        url: 'https://ladyluxeclub.com/ensembles',
        description:
          'Signature 4-piece ensemble in the house’s iconic garnet palette, composed and archived by Lady Luxe Atelier.',
        offer: 'Signature Maison Garnet Edition',
        imageBase64: null,
        imageMime: null,
      },
      {
        id: 'll-ens-midnight',
        name: 'The Midnight Ensemble',
        price: '$125.50',
        category: 'Featured Ensemble',
        url: 'https://ladyluxeclub.com/ensembles',
        description:
          '4-piece Midnight Collection ensemble composed by the house and documented in the Lady Luxe archive.',
        offer: 'Free Membership to The LL Club / The Circle',
        imageBase64: null,
        imageMime: null,
      },
      {
        id: 'll-ens-noir',
        name: 'The Noir Ensemble',
        price: '$100.00',
        category: 'Featured Ensemble',
        url: 'https://ladyluxeclub.com/ensemble/LL-ENS-NOIR',
        description:
          '3-piece Lagerta line ensemble in black — soft-cup bra, brief, and suspender belt. Entered in the house record and numbered on release.',
        offer: 'Numbered on Release · Official House Packaging',
        imageBase64: null,
        imageMime: null,
      },
      {
        id: 'll-ens-noir-2',
        name: 'The Noir No.2 Ensemble',
        price: '$85.00',
        category: 'Featured Ensemble',
        url: 'https://ladyluxeclub.com/ensembles',
        description:
          '3-piece composed noir ensemble designed for effortless evening poise and timeless silhouette.',
        offer: 'The Midnight Collection · Numbered Piece',
        imageBase64: null,
        imageMime: null,
      },
      {
        id: 'll-prod-x3595',
        name: 'Shirley of Hollywood X3595 Black 3 Piece Babydoll',
        price: '$136.68',
        category: 'Numbered Piece',
        url: 'https://ladyluxeclub.com/products',
        description:
          'Ready-to-wear 3-piece black babydoll curated from Shirley of Hollywood and numbered by the house.',
        offer: 'Curated Designer Edit · Ready to Wear',
        imageBase64: null,
        imageMime: null,
      },
      {
        id: 'll-prod-x26918',
        name: 'Shirley of Hollywood X26918 Corset White',
        price: '$133.82',
        category: 'Numbered Piece',
        url: 'https://ladyluxeclub.com/products',
        description:
          'Sculpted bridal & evening white corset from Shirley of Hollywood, selected for the Lady Luxe Atelier collection.',
        offer: 'Curated Designer Edit · Limited Numbered Stock',
        imageBase64: null,
        imageMime: null,
      },
      {
        id: 'll-prod-x20559',
        name: 'Shirley of Hollywood X20559 White Long Robe',
        price: '$133.82',
        category: 'Numbered Piece',
        url: 'https://ladyluxeclub.com/products',
        description:
          'Flowing floor-length white evening robe curated for graceful drape and luminous low-light elegance.',
        offer: 'Explore Full Collection at ladyluxeclub.com/products',
        imageBase64: null,
        imageMime: null,
      },
      {
        id: 'll-prod-xx3489',
        name: 'Shirley of Hollywood XX3489 Set Red',
        price: '$128.06',
        category: 'Numbered Piece',
        url: 'https://ladyluxeclub.com/products',
        description:
          'Bold crimson statement set from Shirley of Hollywood, hand-selected for the Midnight Collection.',
        offer: 'Ready to Wear · Composed by the House',
        imageBase64: null,
        imageMime: null,
      },
      {
        id: 'll-prod-prov-shorty',
        name: 'Provocative Ensemble 2 pcs Shorty Black',
        price: '$63.29',
        category: 'Full Catalog',
        url: 'https://ladyluxeclub.com/products',
        description:
          'Sleek 2-piece black shorty set from Provocative, part of the curated Lady Luxe Atelier intimates catalog.',
        offer: 'Shop 300+ Designer Pieces on ladyluxeclub.com/products',
        imageBase64: null,
        imageMime: null,
      },
      {
        id: 'll-prod-prov-chemise',
        name: 'Provocative Chic Attitude Chemise Black',
        price: '$54.43',
        category: 'Full Catalog',
        url: 'https://ladyluxeclub.com/products',
        description:
          'Chic Attitude black chemise by Provocative — effortless elegance for evening wear and gifting.',
        offer: 'Join The Circle for Private Pricing',
        imageBase64: null,
        imageMime: null,
      },
    ],
  },
  {
    id: 'brand-my-site',
    name: 'My Personal Site & Ventures',
    website: 'https://smartscott.com',
    productsUrl: '',
    ensemblesUrl: '',
    sitemapUrl: '',
    pixelName: '',
    pixelId: '',
    pixelStatus: 'Not Connected',
    industry: 'Digital Brand / E-Commerce / Web Ventures',
    tagline: 'Elevated Digital Experiences & Signature Offerings.',
    tone: 'Modern, bold, clear, high-converting, trustworthy',
    audience:
      'Online shoppers, founders, and clients discovering your flagship site and services.',
    primaryColor: '#6366F1',
    accentColor: '#10B981',
    products: [
      {
        id: 'prod-site-1',
        name: 'Flagship Offer / Featured Service',
        price: '$99',
        category: 'Featured',
        url: 'https://smartscott.com',
        description:
          'Customize this offer or enter your site/sitemap URLs in Brand Kits to auto-sync your real offerings.',
        offer: 'Limited Launch Special',
        imageBase64: null,
        imageMime: null,
      },
    ],
  },
];

// Additional curated catalog pieces that can be pulled via "Sync More Products from Site"
const EXTRA_CATALOG_DISCOVERY = [
  {
    name: 'Beauty Night BN 6529 Velvet & Mesh Teddy',
    price: '$72.50',
    category: 'Synced Catalog',
    url: 'https://ladyluxeclub.com/products',
    description:
      'Velvet-trimmed sheer mesh teddy from Beauty Night, curated for soft-lit silhouettes and house-archived presentation.',
    offer: 'Synced from ladyluxeclub.com/products',
  },
  {
    name: 'Irall Satin & Guipure Lace Kimono Robe',
    price: '$118.00',
    category: 'Synced Catalog',
    url: 'https://ladyluxeclub.com/products',
    description:
      'Fluid European satin kimono robe accented with intricate guipure lace sleeves, ready for evening layering.',
    offer: 'Join The Circle for Private Pricing',
  },
  {
    name: 'Gracya Midnight Sheer Bodysuit',
    price: '$84.90',
    category: 'Synced Catalog',
    url: 'https://ladyluxeclub.com/products',
    description:
      'Architectural sheer lace bodysuit by Gracya, selected for effortless transition from evening tailoring to intimate wear.',
    offer: 'Numbered House Edit',
  },
  {
    name: 'The Velvet Hour 3-Piece Garter Ensemble',
    price: '$149.00',
    category: 'Featured Ensemble',
    url: 'https://ladyluxeclub.com/ensembles',
    description:
      'Composed 3-piece evening set featuring structured balconette support, matching garter belt, and silk-trimmed brief.',
    offer: 'Ships as One Composed Order',
  },
];

const INITIAL_CAMPAIGNS = [
  {
    id: 'camp-1',
    brandId: 'brand-lady-luxe',
    name: 'LLA | The Midnight Couture 3-Pc — Advantage+ Scaling',
    platform: 'Meta',
    objective: 'Conversions (Purchase)',
    status: 'Active',
    dailyBudget: 120,
    spend: 1840,
    roas: 4.3,
    hookRate: 38.4,
    ctr: 2.9,
    conversions: 53,
    angle: 'Luxury Editorial',
  },
  {
    id: 'camp-2',
    brandId: 'brand-lady-luxe',
    name: 'LLA | The Noir Ensemble — 360° Reveal Spark',
    platform: 'TikTok',
    objective: 'Website Conversions',
    status: 'Active',
    dailyBudget: 85,
    spend: 920,
    roas: 3.8,
    hookRate: 44.1,
    ctr: 3.4,
    conversions: 19,
    angle: 'UGC Testimonial',
  },
  {
    id: 'camp-3',
    brandId: 'brand-lady-luxe',
    name: 'LLA | The Circle VIP — Retargeting Ensembles',
    platform: 'Instagram',
    objective: 'Catalog Sales',
    status: 'Paused',
    dailyBudget: 50,
    spend: 410,
    roas: 5.1,
    hookRate: 31.0,
    ctr: 2.4,
    conversions: 14,
    angle: 'Limited-Time Offer',
  },
  {
    id: 'camp-4',
    brandId: 'brand-my-site',
    name: 'Site Launch | Traffic & Retargeting',
    platform: 'Google',
    objective: 'Performance Max',
    status: 'Active',
    dailyBudget: 60,
    spend: 310,
    roas: 3.2,
    hookRate: 29.5,
    ctr: 4.1,
    conversions: 11,
    angle: 'Problem / Solution',
  },
];

const INITIAL_SCHEDULE = [
  {
    id: 'sched-1',
    brandId: 'brand-lady-luxe',
    platform: 'Instagram',
    format: 'Reels (9:16)',
    date: '2026-12-11',
    time: '18:00',
    status: 'Scheduled',
    caption:
      'Composed as one gesture, never assembled from a catalog. Meet The Midnight Couture 3-Piece Ensemble — numbered on release & entered in the house archive. ✨ Explore at ladyluxeclub.com/ensembles #LadyLuxeAtelier #MidnightCollection',
    imageUrl: null,
  },
  {
    id: 'sched-2',
    brandId: 'brand-lady-luxe',
    platform: 'TikTok',
    format: 'UGC Video (9:16)',
    date: '2026-12-12',
    time: '19:30',
    status: 'Scheduled',
    caption:
      'POV: You discovered a maison de couture for the midnight hours where every ensemble is styled for you and numbered on release. 🥂 ladyluxeclub.com/ensembles #LadyLuxeClub #LuxuryIntimates',
    imageUrl: null,
  },
  {
    id: 'sched-3',
    brandId: 'brand-lady-luxe',
    platform: 'Pinterest',
    format: 'Static Pin (3:4)',
    date: '2026-12-14',
    time: '14:00',
    status: 'Draft',
    caption:
      'The Royal Velvet & Vintage Lace 3-Piece Ensemble — garnet, noir, and hand-finished elegance. Shop the full collection at ladyluxeclub.com/products',
    imageUrl: null,
  },
];

const COMPETITOR_ADS_LIBRARY = [
  {
    id: 'spy-1',
    competitor: 'Agent Provocateur',
    niche: 'Luxury Lingerie',
    platform: 'Instagram',
    format: 'Reels (9:16)',
    daysRunning: 48,
    estRoas: '4.6x',
    angle: 'Luxury Editorial',
    hook: 'Stop buying mismatched pieces when a single composed silhouette changes the entire room.',
    body: 'Low-light editorial close-up of silk & French lace with slow gold typography revealing the 3-piece set price and gift box presentation.',
    cta: 'Shop the Collection',
  },
  {
    id: 'spy-2',
    competitor: 'Fleur du Mal',
    niche: 'Luxury Lingerie',
    platform: 'TikTok',
    format: 'UGC Video (9:16)',
    daysRunning: 34,
    estRoas: '3.9x',
    angle: 'Unboxing & Reveal',
    hook: 'Unboxing the only evening set that actually feels like couture instead of fast fashion...',
    body: 'Creator opens matte black rigid box with gold foil seal, holds lace up to candlelight, explains why numbered ensembles beat generic sizing.',
    cta: 'Explore Ensembles',
  },
  {
    id: 'spy-3',
    competitor: 'La Perla',
    niche: 'Luxury Lingerie',
    platform: 'Meta',
    format: 'Static Image (4:5)',
    daysRunning: 62,
    estRoas: '5.2x',
    angle: 'Limited-Time Offer',
    hook: 'Elegance is never loud. Private pricing unlocked for members of the inner circle.',
    body: 'Minimalist split-screen studio shot comparing standard intimates vs. hand-finished silk ensembles, paired with an exclusive VIP club invite.',
    cta: 'Join Private Access',
  },
  {
    id: 'spy-4',
    competitor: 'Skims / Savage X',
    niche: 'Intimates & Apparel',
    platform: 'Pinterest',
    format: 'Static Pin (3:4)',
    daysRunning: 27,
    estRoas: '3.5x',
    angle: 'Problem / Solution',
    hook: 'Tired of piecing together bras, briefs, and robes that never match in undertone?',
    body: 'Clean flat-lay showing a complete 4-piece monochrome noir & ivory look styled as one effortless order.',
    cta: 'View Full Look',
  },
];

const CHART_DATA = [
  { day: 'Mon', spend: 280, revenue: 1120 },
  { day: 'Tue', spend: 310, revenue: 1395 },
  { day: 'Wed', spend: 295, revenue: 1280 },
  { day: 'Thu', spend: 360, revenue: 1620 },
  { day: 'Fri', spend: 440, revenue: 2112 },
  { day: 'Sat', spend: 510, revenue: 2499 },
  { day: 'Sun', spend: 475, revenue: 2232 },
];

const INITIAL_PIXEL_EVENTS = [
  {
    id: 'px-1',
    event: 'Purchase',
    item: 'The Midnight Couture 3-Piece Ensemble',
    value: '$204.98',
    source: 'Browser + CAPI',
    time: '2m ago',
  },
  {
    id: 'px-2',
    event: 'InitiateCheckout',
    item: 'The Royal Velvet & Vintage Lace 3-Piece Ensemble',
    value: '$139.98',
    source: 'Browser + CAPI',
    time: '6m ago',
  },
  {
    id: 'px-3',
    event: 'AddToCart',
    item: 'The Garnet Ensemble',
    value: '$125.50',
    source: 'Browser',
    time: '11m ago',
  },
  {
    id: 'px-4',
    event: 'ViewContent',
    item: 'The Noir Ensemble',
    value: '$100.00',
    source: 'Browser',
    time: '14m ago',
  },
];

const INITIAL_PIXEL_FUNNEL = {
  PageView: 14820,
  ViewContent: 6490,
  AddToCart: 1184,
  InitiateCheckout: 412,
  Purchase: 146,
};

const PLATFORMS = ['Meta', 'Instagram', 'TikTok', 'Pinterest', 'Google'];
const FORMATS = [
  { id: 'static', label: 'Static Image Ad', ratio: '4:5', icon: ImageIcon },
  { id: 'ugc', label: 'Reels / TikTok UGC', ratio: '9:16', icon: Video },
  { id: 'square', label: 'Feed Square Ad', ratio: '1:1', icon: Layers },
  { id: 'carousel', label: 'Carousel Storyboard', ratio: '4:5', icon: FileText },
];
const ANGLES = [
  'Luxury Editorial',
  'UGC Testimonial',
  'Unboxing & Reveal',
  'Problem / Solution',
  'Limited-Time Offer',
];

// ============================================================================
// AI MODEL ROUTER (OPENAI-COMPATIBLE BYOK) & STYLE PRESETS
// ============================================================================
const DEFAULT_AI_CONFIG = {
  copy: {
    label: 'Copy, Hooks & Scripts',
    provider: 'OpenAI',
    baseUrl: 'https://api.openai.com/v1',
    apiKey: '',
    model: 'gpt-4o',
    enabled: false,
  },
  image: {
    label: 'Image Generation',
    provider: 'OpenAI',
    baseUrl: 'https://api.openai.com/v1',
    apiKey: '',
    model: 'gpt-image-1',
    enabled: false,
  },
  video: {
    label: 'Video Commercials',
    provider: 'OpenAI-Compatible',
    baseUrl: 'https://api.openai.com/v1',
    apiKey: '',
    model: 'sora-2',
    enabled: false,
  },
  audio: {
    label: 'Audio & Voiceover (TTS)',
    provider: 'OpenAI',
    baseUrl: 'https://api.openai.com/v1',
    apiKey: '',
    model: 'tts-1-hd',
    voice: 'nova',
    enabled: false,
  },
};

const PROVIDER_PRESETS = [
  { name: 'OpenAI', baseUrl: 'https://api.openai.com/v1', copyModel: 'gpt-4o', imageModel: 'gpt-image-1', videoModel: 'sora-2', audioModel: 'tts-1-hd' },
  { name: 'OpenRouter', baseUrl: 'https://openrouter.ai/api/v1', copyModel: 'anthropic/claude-3.7-sonnet', imageModel: 'black-forest-labs/flux-1.1-pro', videoModel: 'kling-v2', audioModel: 'openai/tts-1-hd' },
  { name: 'Groq (Fast)', baseUrl: 'https://api.groq.com/openai/v1', copyModel: 'llama-3.3-70b-versatile', imageModel: 'flux-schnell', videoModel: 'custom-video', audioModel: 'playai-tts' },
  { name: 'Local Ollama', baseUrl: 'http://localhost:11434/v1', copyModel: 'llama3.2', imageModel: 'flux-local', videoModel: 'wan2.1-local', audioModel: 'kokoro-tts' },
];

const STYLE_PRESETS = [
  {
    id: 'midnight-couture',
    name: 'Midnight Couture',
    badge: 'Signature LLA',
    lighting: 'Warm candlelight & deep garnet rim lighting, 35mm film grain',
    camera: 'Slow macro pan across silk & French lace, shallow depth of field',
    audioMood: 'Sultry cello & velvet ambient hush (82 BPM)',
    palette: ['#D4AF37', '#8B1E3F', '#09090B'],
  },
  {
    id: 'vogue-editorial',
    name: 'Vogue Editorial',
    badge: 'High Fashion',
    lighting: 'Crisp high-contrast studio strobe, clean architectural shadows',
    camera: 'Locked-off medium portrait, decisive editorial cuts',
    audioMood: 'Minimalist Parisian runway synth pulse (110 BPM)',
    palette: ['#F4F4F5', '#D4AF37', '#18181B'],
  },
  {
    id: 'raw-ugc',
    name: 'Raw UGC / iPhone',
    badge: 'TikTok Native',
    lighting: 'Natural window light, authentic bedroom mirror warmth',
    camera: 'Handheld 9:16 vertical, quick 1.5s unboxing & try-on cuts',
    audioMood: 'Crisp conversational voiceover + subtle lo-fi bed',
    palette: ['#F59E0B', '#EC4899', '#1F2937'],
  },
  {
    id: 'cinematic-noir',
    name: 'Cinematic Noir',
    badge: 'Commercial Spot',
    lighting: 'Chiaroscuro venetian-blind shadows, golden hour haze',
    camera: 'Anamorphic 2.39:1 dolly push-in, 24fps luxury cinema',
    audioMood: 'Deep cinematic bass swell + whispered luxury narration',
    palette: ['#EAB308', '#3F3F46', '#000000'],
  },
  {
    id: 'dtc-performance',
    name: 'High-Converting DTC',
    badge: 'Direct Response',
    lighting: 'Bright commercial product clarity, clean specular highlights',
    camera: 'Fast hook visual + split-screen benefit callouts & offer badge',
    audioMood: 'Upbeat modern pop percussion + punchy CTA cadence',
    palette: ['#10B981', '#F59E0B', '#111827'],
  },
];

// ============================================================================
// UTILITY: GENERATE STUDIO-GRADE AD VISUAL ON HTML5 CANVAS (100% LOCAL)
// ============================================================================
function renderAdVisualToDataURL({
  brand,
  product,
  headline,
  subline,
  cta,
  ratio,
  showTextOverlay,
  uploadedImage,
}) {
  return new Promise((resolve) => {
    const dims =
      ratio === '9:16'
        ? { w: 720, h: 1280 }
        : ratio === '1:1'
        ? { w: 900, h: 900 }
        : { w: 800, h: 1000 };

    const canvas = document.createElement('canvas');
    canvas.width = dims.w;
    canvas.height = dims.h;
    const ctx = canvas.getContext('2d');

    const primary = brand?.primaryColor || '#D4AF37';
    const accent = brand?.accentColor || '#8B1E3F';

    // Deep obsidian luxury backdrop
    const bgGrad = ctx.createLinearGradient(0, 0, dims.w, dims.h);
    bgGrad.addColorStop(0, '#0B090C');
    bgGrad.addColorStop(0.55, '#190C12');
    bgGrad.addColorStop(1, '#09090B');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, dims.w, dims.h);

    // Ambient radial glow in brand colors
    const glow1 = ctx.createRadialGradient(
      dims.w * 0.25,
      dims.h * 0.22,
      20,
      dims.w * 0.25,
      dims.h * 0.22,
      dims.w * 0.65
    );
    glow1.addColorStop(0, `${accent}66`);
    glow1.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, dims.w, dims.h);

    const glow2 = ctx.createRadialGradient(
      dims.w * 0.8,
      dims.h * 0.78,
      20,
      dims.w * 0.8,
      dims.h * 0.78,
      dims.w * 0.6
    );
    glow2.addColorStop(0, `${primary}44`);
    glow2.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, dims.w, dims.h);

    const finishDrawing = () => {
      // Elegant double couture frame
      ctx.strokeStyle = `${primary}88`;
      ctx.lineWidth = 2;
      ctx.strokeRect(28, 28, dims.w - 56, dims.h - 56);
      ctx.strokeStyle = `${primary}33`;
      ctx.lineWidth = 1;
      ctx.strokeRect(38, 38, dims.w - 76, dims.h - 76);

      if (showTextOverlay) {
        // Brand crest header
        ctx.fillStyle = primary;
        ctx.font = '600 18px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText((brand?.name || 'LADY LUXE ATELIER').toUpperCase(), dims.w / 2, 92);

        // Thin divider line
        ctx.beginPath();
        ctx.moveTo(dims.w / 2 - 48, 110);
        ctx.lineTo(dims.w / 2 + 48, 110);
        ctx.strokeStyle = primary;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Dark editorial vignette at bottom for crisp legibility
        const vig = ctx.createLinearGradient(0, dims.h * 0.45, 0, dims.h);
        vig.addColorStop(0, 'rgba(9,9,11,0)');
        vig.addColorStop(0.55, 'rgba(9,9,11,0.78)');
        vig.addColorStop(1, 'rgba(9,9,11,0.96)');
        ctx.fillStyle = vig;
        ctx.fillRect(28, dims.h * 0.45, dims.w - 56, dims.h * 0.55 - 28);

        // Category pill
        if (product?.category) {
          ctx.fillStyle = `${primary}28`;
          const pillW = 240;
          ctx.fillRect(dims.w / 2 - pillW / 2, dims.h - 335, pillW, 32);
          ctx.strokeStyle = `${primary}88`;
          ctx.strokeRect(dims.w / 2 - pillW / 2, dims.h - 335, pillW, 32);
          ctx.fillStyle = primary;
          ctx.font = '600 13px sans-serif';
          ctx.fillText(product.category.toUpperCase(), dims.w / 2, dims.h - 314);
        }

        // Wrapped Headline
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 40px Georgia, serif';
        const words = (headline || product?.name || 'The Midnight Collection').split(' ');
        const lines = [];
        let current = '';
        for (const w of words) {
          const test = current ? `${current} ${w}` : w;
          if (ctx.measureText(test).width > dims.w - 130) {
            lines.push(current);
            current = w;
          } else {
            current = test;
          }
        }
        if (current) lines.push(current);

        let yPos = dims.h - 260;
        lines.slice(0, 3).forEach((line) => {
          ctx.fillText(line, dims.w / 2, yPos);
          yPos += 48;
        });

        // Subline / Offer
        ctx.fillStyle = '#E4E4E7';
        ctx.font = '400 18px sans-serif';
        const cleanSub = (subline || product?.offer || brand?.tagline || '').slice(0, 74);
        ctx.fillText(cleanSub, dims.w / 2, yPos + 14);

        // Price & CTA button
        const btnW = 270;
        const btnH = 54;
        const btnX = dims.w / 2 - btnW / 2;
        const btnY = dims.h - 118;
        ctx.fillStyle = primary;
        ctx.fillRect(btnX, btnY, btnW, btnH);

        ctx.fillStyle = '#09090B';
        ctx.font = '700 16px sans-serif';
        const btnLabel = product?.price
          ? `${(cta || 'SHOP NOW').toUpperCase()}  ·  ${product.price}`
          : (cta || 'EXPLORE COLLECTION').toUpperCase();
        ctx.fillText(btnLabel, dims.w / 2, btnY + 33);

        // Domain footer
        ctx.fillStyle = '#A1A1AA';
        ctx.font = '500 13px sans-serif';
        const domain = (brand?.website || 'ladyluxeclub.com').replace(/^https?:\/\//, '');
        ctx.fillText(domain, dims.w / 2, dims.h - 44);
      }

      resolve(canvas.toDataURL('image/png'));
    };

    if (uploadedImage) {
      const img = new window.Image();
      img.onload = () => {
        const scale = Math.max(dims.w / img.width, dims.h / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        ctx.save();
        ctx.globalAlpha = 0.88;
        ctx.drawImage(img, (dims.w - drawW) / 2, (dims.h - drawH) / 2, drawW, drawH);
        ctx.restore();
        finishDrawing();
      };
      img.onerror = () => finishDrawing();
      img.src = uploadedImage;
    } else {
      ctx.save();
      ctx.strokeStyle = `${primary}35`;
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.ellipse(
          dims.w / 2,
          dims.h * 0.4,
          140 + i * 32,
          210 + i * 24,
          Math.PI / 8,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }
      ctx.fillStyle = `${primary}18`;
      ctx.font = 'italic 220px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText((brand?.name || 'LL').slice(0, 2).toUpperCase(), dims.w / 2, dims.h * 0.47);
      ctx.restore();
      finishDrawing();
    }
  });
}

// ============================================================================
// UTILITY: GENERATE HIGH-CONVERTING AD COPY & UGC SCRIPTS
// ============================================================================
function buildAdPackage({ brand, product, platform, format, angle, customHook, refineNote }) {
  const itemName = product ? product.name : brand.name;
  const priceText = product?.price ? ` (${product.price})` : '';
  const offerText = product?.offer || brand.tagline;
  const targetUrl = product?.url || brand.productsUrl || brand.website;

  const angleHooks = {
    'Luxury Editorial': `Composed as one gesture, never assembled from a catalog. Meet ${itemName}.`,
    'UGC Testimonial': `POV: You finally found evening wear that feels like a private maison de couture—not fast fashion.`,
    'Unboxing & Reveal': `Wait until you see the velvet & lace detail on ${itemName} when the box opens...`,
    'Problem / Solution': `Tired of piecing together intimates that never quite match in tone or silhouette?`,
    'Limited-Time Offer': `Numbered on release & entered in the house archive — ${offerText}.`,
  };

  let hook = customHook?.trim() || angleHooks[angle] || angleHooks['Luxury Editorial'];
  let headline = product ? `${product.name}` : `${brand.name} — Signature Collection`;
  let cta =
    platform === 'Pinterest'
      ? 'Explore Look'
      : angle === 'Limited-Time Offer'
      ? 'Join The Circle'
      : 'Shop Ensemble';

  let primaryText = `${hook}\n\n${
    product?.description || brand.tagline
  }\n\n✨ ${offerText}\n🔗 Discover the full collection: ${targetUrl}`;

  if (refineNote?.trim()) {
    const note = refineNote.toLowerCase();
    if (note.includes('short') || note.includes('punch')) {
      primaryText = `${hook}\n\n${itemName}${priceText}. ${offerText}.\nShop now: ${targetUrl}`;
    } else if (note.includes('urgent') || note.includes('scarc')) {
      hook = `Limited numbered release — once archived, it is gone. ${hook}`;
      primaryText = `${hook}\n\n${itemName}${priceText} is composed in small numbered runs. Claim yours before the archive closes.\n🔗 ${targetUrl}`;
      cta = 'Claim Yours Now';
    } else if (note.includes('circle') || note.includes('vip')) {
      primaryText = `${hook}\n\nMembers of The Circle receive early access and private house pricing on ${itemName}${priceText}. Join free today.\n🔗 ${targetUrl}`;
      cta = 'Unlock VIP Access';
    } else {
      primaryText = `${hook}\n\n[Refined Focus: ${refineNote.trim()}]\n${
        product?.description || brand.tagline
      }\n\n✨ ${offerText}\n🔗 ${targetUrl}`;
    }
  }

  const hookVariations = [
    `Why discerning women are switching to numbered, house-composed ensembles.`,
    `Elegance, not extravagance. ${itemName}${priceText} is made for low light and long memories.`,
    `You deserve to be seen — styled as one complete evening gesture at ${brand.website.replace(
      /^https?:\/\//,
      ''
    )}.`,
  ];

  const ugcScript = [
    {
      time: '0:00 - 0:03',
      visual: 'Warm candlelit close-up of hands untying satin ribbon on matte black house box.',
      audio: `"${hook}"`,
    },
    {
      time: '0:03 - 0:09',
      visual: `Slow pan across the fabric texture of ${itemName} showing lace & silhouette details.`,
      audio: `"Every piece from ${brand.name} is composed together as one set—no guessing if the tones match."`,
    },
    {
      time: '0:09 - 0:15',
      visual: 'Text overlay showing numbered archive card + price & Circle membership perk.',
      audio: `"It's numbered on release, entered in the house archive, and ${offerText.toLowerCase()}."`,
    },
    {
      time: '0:15 - 0:20',
      visual: `Clean end-card with ${brand.name} logo and direct URL overlay.`,
      audio: `"Tap below to explore ${targetUrl.replace(/^https?:\/\//, '')}."`,
    },
  ];

  return {
    hook,
    headline,
    primaryText,
    cta,
    targetUrl,
    hookVariations,
    ugcScript,
    hashtags:
      brand.id === 'brand-lady-luxe'
        ? '#LadyLuxeAtelier #LadyLuxeClub #MidnightCollection #LuxuryLingerie #EveningIntimates'
        : `#${brand.name.replace(/\s+/g, '')} #SignatureOffer #BrandLaunch`,
  };
}

// ============================================================================
// UTILITY: LOCALIZE CAPTIONS FOR INTERNATIONAL AUDIENCES
// ============================================================================
function localizeCaption(text, lang) {
  const prefixes = {
    French: '🇫🇷 [Édition Française · Maison de Couture] ',
    Spanish: '🇪🇸 [Edición en Español · Colección Exclusiva] ',
    Italian: '🇮🇹 [Edizione Italiana · Alta Sartoria] ',
    German: '🇩🇪 [Deutsche Ausgabe · Exklusive Kollektion] ',
    Japanese: '🇯🇵 [日本語版・ミッドナイトコレクション] ',
  };
  const closings = {
    French:
      '\n\nÉlégance, non extravagance. Découvrez la collection complète sur ladyluxeclub.com/ensembles ✨',
    Spanish:
      '\n\nElegancia, no extravagancia. Descubre la colección completa en ladyluxeclub.com/ensembles ✨',
    Italian:
      '\n\nEleganza, non stravaganza. Scopri la collezione completa su ladyluxeclub.com/ensembles ✨',
    German:
      '\n\nEleganz statt Extravaganz. Entdecke die Kollektion auf ladyluxeclub.com/ensembles ✨',
    Japanese:
      '\n\n気品ある夜のために。コレクション全ラインナップは ladyluxeclub.com/ensembles へ ✨',
  };
  const cleaned = text.replace(/^[^\n]*\[[^\]]+\]\s*/u, '');
  return `${prefixes[lang] || ''}${cleaned}${closings[lang] || ''}`;
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Navigation & UI state
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timer);
  }, [toast]);

  // Persistent Brands, Campaigns, Schedule & Saved Assets
  const [brands, setBrands] = useState(() => {
    try {
      const saved = localStorage.getItem('atelier_os_brands_v4');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.map((b) =>
          b.id === 'brand-lady-luxe' && !b.pixelId
            ? {
                ...b,
                pixelName: 'ladyluxe',
                pixelId: '2270741986825617',
                pixelStatus: 'Alive & Hot',
              }
            : b
        );
      }
      return INITIAL_BRANDS;
    } catch {
      return INITIAL_BRANDS;
    }
  });

  const [activeBrandId, setActiveBrandId] = useState('brand-lady-luxe');

  const activeBrand = useMemo(
    () => brands.find((b) => b.id === activeBrandId) || brands[0],
    [brands, activeBrandId]
  );

  const [campaigns, setCampaigns] = useState(() => {
    try {
      const saved = localStorage.getItem('atelier_os_campaigns_v4');
      return saved ? JSON.parse(saved) : INITIAL_CAMPAIGNS;
    } catch {
      return INITIAL_CAMPAIGNS;
    }
  });

  const [schedule, setSchedule] = useState(() => {
    try {
      const saved = localStorage.getItem('atelier_os_schedule_v4');
      return saved ? JSON.parse(saved) : INITIAL_SCHEDULE;
    } catch {
      return INITIAL_SCHEDULE;
    }
  });

  const [savedAssets, setSavedAssets] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem('atelier_os_brands_v4', JSON.stringify(brands));
    } catch {}
  }, [brands]);

  useEffect(() => {
    try {
      localStorage.setItem('atelier_os_campaigns_v4', JSON.stringify(campaigns));
    } catch {}
  }, [campaigns]);

  useEffect(() => {
    try {
      localStorage.setItem('atelier_os_schedule_v4', JSON.stringify(schedule));
    } catch {}
  }, [schedule]);

  // ==========================================================================
  // META PIXEL & DATASET TELEMETRY STATE
  // ==========================================================================
  const [pixelFunnel, setPixelFunnel] = useState(INITIAL_PIXEL_FUNNEL);
  const [pixelEvents, setPixelEvents] = useState(INITIAL_PIXEL_EVENTS);
  const [chartData, setChartData] = useState(CHART_DATA);

  // ==========================================================================
  // LIVE META GRAPH API CONNECTION STATE (LOCAL BROWSER STORAGE ONLY)
  // ==========================================================================
  const [metaCreds, setMetaCreds] = useState(() => {
    try {
      const saved = localStorage.getItem('atelier_os_meta_creds_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [showMetaConnectModal, setShowMetaConnectModal] = useState(false);
  const [metaForm, setMetaForm] = useState({ accessToken: '', adAccountId: '', datePreset: 'last_7d' });
  const [isSyncingMeta, setIsSyncingMeta] = useState(false);
  const [metaSyncError, setMetaSyncError] = useState('');
  const [liveDataMeta, setLiveDataMeta] = useState({
    isLive: false,
    source: 'demo',
    lastSynced: null,
    pixelLastFired: null,
    pixelLiveName: null,
  });
  const csvInputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem('atelier_os_meta_creds_v1', JSON.stringify(metaCreds));
    } catch {}
  }, [metaCreds]);

  const activeMetaCred = metaCreds[activeBrand.id] || {
    accessToken: '',
    adAccountId: '',
    datePreset: 'last_7d',
  };

  const openMetaConnectModal = () => {
    setMetaForm({
      accessToken: activeMetaCred.accessToken || '',
      adAccountId: activeMetaCred.adAccountId || '',
      datePreset: activeMetaCred.datePreset || 'last_7d',
    });
    setMetaSyncError('');
    setShowMetaConnectModal(true);
  };

  const handleSyncMetaLive = async (overrideForm = null) => {
    const creds = overrideForm || activeMetaCred;
    const token = (creds.accessToken || '').trim();
    const rawActId = (creds.adAccountId || '').trim();
    const datePreset = creds.datePreset || 'last_7d';
    const pixelId = (activeBrand.pixelId || '').trim();

    if (!token) {
      setMetaSyncError('Please paste your Meta Graph API Access Token.');
      return;
    }

    setIsSyncingMeta(true);
    setMetaSyncError('');

    try {
      let syncedAnything = false;
      let pixelLastFired = null;
      let pixelLiveName = activeBrand.pixelName || 'ladyluxe';

      // 1. Fetch Live Pixel Metadata & Event Stats
      if (pixelId) {
        const days = datePreset === 'last_30d' ? 30 : datePreset === 'today' ? 1 : 7;
        const startTime = Math.floor(Date.now() / 1000) - days * 86400;

        const [metaRes, statsRes] = await Promise.all([
          fetch(
            `https://graph.facebook.com/v21.0/${encodeURIComponent(
              pixelId
            )}?fields=name,last_fired_time,is_unavailable&access_token=${encodeURIComponent(token)}`
          ),
          fetch(
            `https://graph.facebook.com/v21.0/${encodeURIComponent(
              pixelId
            )}/stats?aggregation=event&start_time=${startTime}&access_token=${encodeURIComponent(
              token
            )}`
          ),
        ]);

        const metaJson = await metaRes.json();
        if (metaJson.error) {
          throw new Error(metaJson.error.message || 'Meta Pixel API error.');
        }

        if (metaJson.name) pixelLiveName = metaJson.name;
        if (metaJson.last_fired_time) {
          pixelLastFired = new Date(metaJson.last_fired_time).toLocaleString();
        }

        const statsJson = await statsRes.json();
        if (statsJson.error) {
          throw new Error(statsJson.error.message || 'Could not fetch pixel event stats.');
        }

        const aggregated = {
          PageView: 0,
          ViewContent: 0,
          AddToCart: 0,
          InitiateCheckout: 0,
          Purchase: 0,
        };
        const liveStreamItems = [];

        if (Array.isArray(statsJson.data)) {
          statsJson.data.forEach((bucket) => {
            if (Array.isArray(bucket.data)) {
              bucket.data.forEach((entry) => {
                const evName = entry.value;
                const evCount = Number(entry.count) || 0;
                if (evName) {
                  aggregated[evName] = (aggregated[evName] || 0) + evCount;
                }
              });
            }
          });
        }

        Object.entries(aggregated)
          .filter(([, count]) => count > 0)
          .forEach(([evName, count], idx) => {
            liveStreamItems.push({
              id: `live-px-${Date.now()}-${idx}`,
              event: evName,
              item: `${count.toLocaleString()} events recorded (${datePreset.replace('_', ' ')})`,
              value: 'Live Pixel',
              source: 'Meta Graph API',
              time: pixelLastFired ? 'Active' : 'Synced',
            });
          });

        setPixelFunnel(aggregated);
        setPixelEvents(
          liveStreamItems.length > 0
            ? liveStreamItems
            : [
                {
                  id: `live-px-empty-${Date.now()}`,
                  event: 'PageView',
                  item: 'Connected to Meta Pixel — 0 events in selected window',
                  value: '$0.00',
                  source: 'Meta Graph API',
                  time: 'Just now',
                },
              ]
        );
        syncedAnything = true;
      }

      // 2. Fetch Live Ad Account Daily Chart & Campaigns (if Ad Account ID provided)
      if (rawActId) {
        const actId = rawActId.startsWith('act_') ? rawActId : `act_${rawActId}`;
        const [insightsRes, campsRes] = await Promise.all([
          fetch(
            `https://graph.facebook.com/v21.0/${encodeURIComponent(
              actId
            )}/insights?date_preset=${datePreset}&time_increment=1&fields=date_start,spend,action_values,actions,ctr&access_token=${encodeURIComponent(
              token
            )}`
          ),
          fetch(
            `https://graph.facebook.com/v21.0/${encodeURIComponent(
              actId
            )}/campaigns?fields=id,name,status,objective,daily_budget,insights.date_preset(${datePreset}){spend,ctr,actions,action_values,purchase_roas}&limit=25&access_token=${encodeURIComponent(
              token
            )}`
          ),
        ]);

        const insightsJson = await insightsRes.json();
        if (insightsJson.error) {
          throw new Error(insightsJson.error.message || 'Meta Ad Account insights error.');
        }

        if (Array.isArray(insightsJson.data) && insightsJson.data.length > 0) {
          const parsedChart = insightsJson.data.map((row) => {
            const spend = parseFloat(row.spend || 0);
            const purchaseValObj = (row.action_values || []).find(
              (a) =>
                a.action_type === 'purchase' ||
                a.action_type === 'omni_purchase' ||
                a.action_type === 'offsite_conversion.fb_pixel_purchase'
            );
            const revenue = purchaseValObj ? parseFloat(purchaseValObj.value || 0) : 0;
            const dateLabel = row.date_start ? row.date_start.slice(5) : '';
            return {
              day: dateLabel,
              spend: Math.round(spend * 100) / 100,
              revenue: Math.round(revenue * 100) / 100,
            };
          });
          setChartData(parsedChart);
        }

        const campsJson = await campsRes.json();
        if (!campsJson.error && Array.isArray(campsJson.data)) {
          const liveCampaigns = campsJson.data.map((c) => {
            const ins = c.insights?.data?.[0] || {};
            const spend = parseFloat(ins.spend || 0);
            const ctr = parseFloat(ins.ctr || 0);
            const roasArr = ins.purchase_roas || [];
            const roasVal = roasArr[0] ? parseFloat(roasArr[0].value || 0) : 0;
            const purchasesObj = (ins.actions || []).find(
              (a) =>
                a.action_type === 'purchase' ||
                a.action_type === 'omni_purchase' ||
                a.action_type === 'offsite_conversion.fb_pixel_purchase'
            );
            return {
              id: `meta-${c.id}`,
              brandId: activeBrand.id,
              name: c.name,
              platform: 'Meta',
              objective: (c.objective || 'Conversions').replace(/_/g, ' '),
              status: c.status === 'ACTIVE' ? 'Active' : 'Paused',
              dailyBudget: c.daily_budget ? Math.round(Number(c.daily_budget) / 100) : 0,
              spend: Math.round(spend * 100) / 100,
              roas: Math.round(roasVal * 100) / 100,
              hookRate: Math.round(Math.min(65, ctr * 12) * 10) / 10,
              ctr: Math.round(ctr * 100) / 100,
              conversions: purchasesObj ? Number(purchasesObj.value || 0) : 0,
              angle: 'Live Meta Campaign',
            };
          });

          setCampaigns((prev) => [
            ...liveCampaigns,
            ...prev.filter((p) => p.brandId !== activeBrand.id),
          ]);
        }
        syncedAnything = true;
      }

      if (!syncedAnything) {
        throw new Error('Add a Pixel ID or Ad Account ID to sync live stats.');
      }

      setMetaCreds((prev) => ({
        ...prev,
        [activeBrand.id]: {
          accessToken: token,
          adAccountId: rawActId,
          datePreset,
        },
      }));
      setLiveDataMeta({
        isLive: true,
        source: 'meta_api',
        lastSynced: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        pixelLastFired,
        pixelLiveName,
      });
      setShowMetaConnectModal(false);
      showToast('Synced live stats from Meta Graph API!');
    } catch (err) {
      setMetaSyncError(
        err?.message ||
          'Could not connect to Meta Graph API. Check your token permissions (ads_read / read_insights) or import a Meta CSV below.'
      );
    } finally {
      setIsSyncingMeta(false);
    }
  };

  const handleDisconnectMeta = () => {
    setMetaCreds((prev) => {
      const next = { ...prev };
      delete next[activeBrand.id];
      return next;
    });
    setPixelFunnel(INITIAL_PIXEL_FUNNEL);
    setPixelEvents(INITIAL_PIXEL_EVENTS);
    setChartData(CHART_DATA);
    setCampaigns(INITIAL_CAMPAIGNS);
    setLiveDataMeta({
      isLive: false,
      source: 'demo',
      lastSynced: null,
      pixelLastFired: null,
      pixelLiveName: null,
    });
    setShowMetaConnectModal(false);
    showToast('Disconnected Meta token & restored demo view.');
  };

  const handleCsvUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const text = String(reader.result || '').trim();
        const lines = text.split(/\r?\n/).filter(Boolean);
        if (lines.length < 2) {
          setMetaSyncError('CSV file appears empty.');
          return;
        }
        const headers = lines[0].split(',').map((h) => h.replace(/"/g, '').trim().toLowerCase());
        const findCol = (keywords) =>
          headers.findIndex((h) => keywords.some((k) => h.includes(k)));

        const nameIdx = findCol(['campaign name', 'campaign', 'ad set', 'name']);
        const spendIdx = findCol(['amount spent', 'spend']);
        const roasIdx = findCol(['roas', 'return on ad spend']);
        const ctrIdx = findCol(['ctr']);
        const convIdx = findCol(['purchases', 'results', 'conversions']);
        const statusIdx = findCol(['delivery', 'status']);

        const parsedCampaigns = lines.slice(1).map((line, idx) => {
          const cols = line.split(',').map((c) => c.replace(/"/g, '').trim());
          const spend = spendIdx >= 0 ? parseFloat(cols[spendIdx].replace(/[^0-9.]/g, '')) || 0 : 0;
          const roas = roasIdx >= 0 ? parseFloat(cols[roasIdx].replace(/[^0-9.]/g, '')) || 0 : 0;
          const ctr = ctrIdx >= 0 ? parseFloat(cols[ctrIdx].replace(/[^0-9.]/g, '')) || 0 : 0;
          const conv = convIdx >= 0 ? parseInt(cols[convIdx].replace(/[^0-9]/g, ''), 10) || 0 : 0;
          const rawStatus = statusIdx >= 0 ? cols[statusIdx].toLowerCase() : 'active';
          return {
            id: `csv-${Date.now()}-${idx}`,
            brandId: activeBrand.id,
            name: nameIdx >= 0 && cols[nameIdx] ? cols[nameIdx] : `Imported Campaign #${idx + 1}`,
            platform: 'Meta',
            objective: 'CSV Import',
            status: rawStatus.includes('active') ? 'Active' : 'Paused',
            dailyBudget: Math.max(10, Math.round(spend / 7) || 50),
            spend,
            roas,
            hookRate: Math.round(Math.min(60, ctr * 11) * 10) / 10,
            ctr,
            conversions: conv,
            angle: 'Imported Report',
          };
        });

        setCampaigns((prev) => [
          ...parsedCampaigns,
          ...prev.filter((p) => p.brandId !== activeBrand.id),
        ]);
        setLiveDataMeta({
          isLive: true,
          source: 'csv',
          lastSynced: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          pixelLastFired: null,
          pixelLiveName: activeBrand.pixelName || 'ladyluxe',
        });
        setShowMetaConnectModal(false);
        showToast(`Imported ${parsedCampaigns.length} real campaigns from CSV!`);
      } catch {
        setMetaSyncError('Could not parse CSV. Export standard columns from Meta Ads Manager.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleFireTestPixelEvent = (eventType) => {
    if (!activeBrand?.pixelId) {
      showToast('Connect a Pixel ID in Brand Kits first.', 'error');
      return;
    }
    const sampleProd =
      activeBrand.products[Math.floor(Math.random() * activeBrand.products.length)] || {
        name: activeBrand.name,
        price: '$125.00',
      };
    setPixelFunnel((prev) => ({
      ...prev,
      [eventType]: (prev[eventType] || 0) + 1,
    }));
    setPixelEvents((prev) => [
      {
        id: `px-${Date.now()}`,
        event: eventType,
        item: sampleProd.name,
        value: sampleProd.price || '$0.00',
        source: 'Test Event (CAPI)',
        time: 'Just now',
      },
      ...prev.slice(0, 7),
    ]);
    showToast(
      `Fired test "${eventType}" to dataset ${activeBrand.pixelName || 'pixel'} (${activeBrand.pixelId})`
    );
  };

  const handleCopyPixelSnippet = () => {
    const pid = activeBrand?.pixelId || '2270741986825617';
    const snippet = `<!-- Meta Pixel Code: ${activeBrand?.pixelName || 'ladyluxe'} -->\n<script>\n!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?\nn.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;\nn.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;\nt.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,\ndocument,'script','https://connect.facebook.net/en_US/fbevents.js');\nfbq('init', '${pid}');\nfbq('track', 'PageView');\n</script>`;
    navigator.clipboard?.writeText(snippet);
    showToast(`Copied Meta Pixel snippet for ${pid}!`);
  };

  // ==========================================================================
  // AD CREATIVE STUDIO STATE
  // ==========================================================================
  const [studioSubTab, setStudioSubTab] = useState('image');
  const [selectedStyleId, setSelectedStyleId] = useState('midnight-couture');
  const [customStyleNotes, setCustomStyleNotes] = useState('');
  const [videoDuration, setVideoDuration] = useState('15s');
  const [audioScript, setAudioScript] = useState(
    'Composed as one gesture, never assembled from a catalog. Discover The Midnight Couture 3-Piece Ensemble—numbered on release and entered in the Lady Luxe house archive. Explore at ladyluxeclub.com.'
  );
  const [audioMood, setAudioMood] = useState('Sultry Cello & Velvet Ambient');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [generatedAudioUrl, setGeneratedAudioUrl] = useState(null);

  // OpenAI-Compatible AI Model Router State (stored locally in browser)
  const [aiConfig, setAiConfig] = useState(() => {
    try {
      const saved = localStorage.getItem('atelier_os_ai_models_v1');
      return saved ? { ...DEFAULT_AI_CONFIG, ...JSON.parse(saved) } : DEFAULT_AI_CONFIG;
    } catch {
      return DEFAULT_AI_CONFIG;
    }
  });
  const [testingModelSlot, setTestingModelSlot] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('atelier_os_ai_models_v1', JSON.stringify(aiConfig));
    } catch {}
  }, [aiConfig]);

  const activeStyle = useMemo(
    () => STYLE_PRESETS.find((s) => s.id === selectedStyleId) || STYLE_PRESETS[0],
    [selectedStyleId]
  );

  const updateAiSlot = (slot, patch) => {
    setAiConfig((prev) => ({
      ...prev,
      [slot]: { ...prev[slot], ...patch },
    }));
  };

  const applyProviderPreset = (slot, preset) => {
    const modelMap = {
      copy: preset.copyModel,
      image: preset.imageModel,
      video: preset.videoModel,
      audio: preset.audioModel,
    };
    updateAiSlot(slot, {
      provider: preset.name,
      baseUrl: preset.baseUrl,
      model: modelMap[slot] || prevModelFallback(slot),
    });
    showToast(`Applied ${preset.name} preset to ${aiConfig[slot].label}`);
  };

  const prevModelFallback = (slot) => DEFAULT_AI_CONFIG[slot]?.model || 'gpt-4o';

  const handleTestAiSlot = async (slot) => {
    const cfg = aiConfig[slot];
    if (!cfg.baseUrl) {
      showToast('Enter a Base URL first.', 'error');
      return;
    }
    setTestingModelSlot(slot);
    try {
      const cleanBase = cfg.baseUrl.replace(/\/+$/, '');
      const headers = { 'Content-Type': 'application/json' };
      if (cfg.apiKey.trim()) headers.Authorization = `Bearer ${cfg.apiKey.trim()}`;
      const res = await fetch(`${cleanBase}/models`, { headers });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData?.error?.message || `HTTP ${res.status}`);
      }
      updateAiSlot(slot, { enabled: true });
      showToast(`Connected to ${cfg.provider} (${cfg.model})!`);
    } catch (err) {
      showToast(`Connection check failed: ${err.message}`, 'error');
    } finally {
      setTestingModelSlot(null);
    }
  };

  const handleBrowserVoicePreview = () => {
    try {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        showToast('Browser speech preview not supported on this device.', 'error');
        return;
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(audioScript);
      utter.rate = 0.94;
      utter.pitch = 0.98;
      utter.onstart = () => setIsSpeaking(true);
      utter.onend = () => setIsSpeaking(false);
      utter.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utter);
    } catch {
      setIsSpeaking(false);
    }
  };

  const handleStopVoicePreview = () => {
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {}
    setIsSpeaking(false);
  };

  const handleGenerateAiVoiceover = async () => {
    const cfg = aiConfig.audio;
    if (!cfg.apiKey.trim() && !cfg.baseUrl.includes('localhost')) {
      handleBrowserVoicePreview();
      showToast('Playing instant local voice preview (add an Audio API key in AI Models for MP3 export).');
      return;
    }
    setIsGeneratingAudio(true);
    try {
      const cleanBase = cfg.baseUrl.replace(/\/+$/, '');
      const headers = { 'Content-Type': 'application/json' };
      if (cfg.apiKey.trim()) headers.Authorization = `Bearer ${cfg.apiKey.trim()}`;
      const res = await fetch(`${cleanBase}/audio/speech`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model: cfg.model || 'tts-1-hd',
          voice: cfg.voice || 'nova',
          input: audioScript,
        }),
      });
      if (!res.ok) throw new Error(`TTS API returned HTTP ${res.status}`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setGeneratedAudioUrl(url);
      showToast(`Generated studio MP3 voiceover via ${cfg.model}!`);
    } catch (err) {
      showToast(`Audio API fallback: ${err.message}. Playing browser preview.`, 'error');
      handleBrowserVoicePreview();
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  const [selectedProductId, setSelectedProductId] = useState(
    INITIAL_BRANDS[0].products[0]?.id || ''
  );
  const [selectedPlatform, setSelectedPlatform] = useState('Instagram');
  const [selectedFormat, setSelectedFormat] = useState('static');
  const [selectedAngle, setSelectedAngle] = useState('Luxury Editorial');
  const [customHook, setCustomHook] = useState('');
  const [showTextOverlay, setShowTextOverlay] = useState(true);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [generatedCreative, setGeneratedCreative] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [refineInput, setRefineInput] = useState('');
  const [copiedKey, setCopiedKey] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (activeBrand?.products?.length > 0) {
      const exists = activeBrand.products.some((p) => p.id === selectedProductId);
      if (!exists) setSelectedProductId(activeBrand.products[0].id);
    } else {
      setSelectedProductId('');
    }
  }, [activeBrand, selectedProductId]);

  const selectedProduct = useMemo(
    () => activeBrand?.products?.find((p) => p.id === selectedProductId) || null,
    [activeBrand, selectedProductId]
  );

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedImage(reader.result);
      showToast('Product photo attached for ad styling!');
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateAd = async (refineNote = '') => {
    setIsGenerating(true);
    try {
      const formatObj = FORMATS.find((f) => f.id === selectedFormat) || FORMATS[0];
      let pkg = buildAdPackage({
        brand: activeBrand,
        product: selectedProduct,
        platform: selectedPlatform,
        format: formatObj.label,
        angle: selectedAngle,
        customHook,
        refineNote,
      });

      let usedLiveCopyModel = null;
      let usedLiveImageModel = null;

      // Optional: Call user's configured OpenAI-compatible Copy/Script model
      const copyCfg = aiConfig.copy;
      if (copyCfg.enabled && (copyCfg.apiKey.trim() || copyCfg.baseUrl.includes('localhost'))) {
        try {
          const cleanBase = copyCfg.baseUrl.replace(/\/+$/, '');
          const headers = { 'Content-Type': 'application/json' };
          if (copyCfg.apiKey.trim()) headers.Authorization = `Bearer ${copyCfg.apiKey.trim()}`;
          const res = await fetch(`${cleanBase}/chat/completions`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
              model: copyCfg.model || 'gpt-4o',
              response_format: { type: 'json_object' },
              messages: [
                {
                  role: 'system',
                  content:
                    'You are a luxury performance creative director. Return valid JSON with keys: hook, headline, primaryText, cta, hashtags, hookVariations (array of 3 strings).',
                },
                {
                  role: 'user',
                  content: `Brand: ${activeBrand.name} (${activeBrand.tone}). Product: ${
                    selectedProduct?.name || activeBrand.name
                  } (${selectedProduct?.price || ''}). Platform: ${selectedPlatform}. Angle: ${selectedAngle}. Style: ${
                    activeStyle.name
                  } (${activeStyle.lighting}). ${customHook ? `Hook direction: ${customHook}.` : ''} ${
                    refineNote ? `Refinement: ${refineNote}.` : ''
                  } ${customStyleNotes ? `Style notes: ${customStyleNotes}.` : ''}`,
                },
              ],
            }),
          });
          if (res.ok) {
            const json = await res.json();
            const parsed = JSON.parse(json.choices?.[0]?.message?.content || '{}');
            pkg = {
              ...pkg,
              hook: parsed.hook || pkg.hook,
              headline: parsed.headline || pkg.headline,
              primaryText: parsed.primaryText || pkg.primaryText,
              cta: parsed.cta || pkg.cta,
              hashtags: parsed.hashtags || pkg.hashtags,
              hookVariations:
                Array.isArray(parsed.hookVariations) && parsed.hookVariations.length > 0
                  ? parsed.hookVariations
                  : pkg.hookVariations,
            };
            usedLiveCopyModel = copyCfg.model;
          }
        } catch {
          // Gracefully fall back to local copy engine
        }
      }

      // Optional: Call user's configured OpenAI-compatible Image model
      let baseImgForCanvas = uploadedImage;
      const imgCfg = aiConfig.image;
      if (
        !uploadedImage &&
        imgCfg.enabled &&
        (imgCfg.apiKey.trim() || imgCfg.baseUrl.includes('localhost'))
      ) {
        try {
          const cleanBase = imgCfg.baseUrl.replace(/\/+$/, '');
          const headers = { 'Content-Type': 'application/json' };
          if (imgCfg.apiKey.trim()) headers.Authorization = `Bearer ${imgCfg.apiKey.trim()}`;
          const res = await fetch(`${cleanBase}/images/generations`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
              model: imgCfg.model || 'gpt-image-1',
              prompt: `Luxury commercial product photography for ${activeBrand.name}, featuring ${
                selectedProduct?.name || activeBrand.name
              }. Style: ${activeStyle.name}. Lighting: ${activeStyle.lighting}. Camera: ${
                activeStyle.camera
              }. ${customStyleNotes}`,
              size: '1024x1024',
            }),
          });
          if (res.ok) {
            const imgJson = await res.json();
            const first = imgJson.data?.[0];
            if (first?.b64_json) {
              baseImgForCanvas = `data:image/png;base64,${first.b64_json}`;
              usedLiveImageModel = imgCfg.model;
            } else if (first?.url) {
              baseImgForCanvas = first.url;
              usedLiveImageModel = imgCfg.model;
            }
          }
        } catch {
          // Gracefully fall back to local Canvas renderer
        }
      }

      const imageUrl = await renderAdVisualToDataURL({
        brand: activeBrand,
        product: selectedProduct,
        headline: pkg.headline,
        subline: selectedProduct?.offer || activeBrand.tagline,
        cta: pkg.cta,
        ratio: formatObj.ratio,
        showTextOverlay,
        uploadedImage: baseImgForCanvas,
      });

      // Sync voiceover script to the new creative
      setAudioScript(`${pkg.hook} ${selectedProduct?.description || activeBrand.tagline} Explore at ${pkg.targetUrl.replace(/^https?:\/\//, '')}.`);

      const creativeObj = {
        id: `ad-${Date.now()}`,
        brandId: activeBrand.id,
        brandName: activeBrand.name,
        productName: selectedProduct ? selectedProduct.name : activeBrand.name,
        platform: selectedPlatform,
        format: formatObj.label,
        ratio: formatObj.ratio,
        angle: selectedAngle,
        styleName: activeStyle.name,
        modelBadge: usedLiveCopyModel || usedLiveImageModel || 'Local Studio Engine',
        imageUrl,
        ...pkg,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setGeneratedCreative(creativeObj);
      setRefineInput('');
      showToast(
        usedLiveCopyModel
          ? `Generated via ${usedLiveCopyModel}!`
          : refineNote
          ? 'Creative refined!'
          : 'Ad creative & copy generated!'
      );
    } catch {
      showToast('Could not generate creative. Please try again.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyText = (text, key) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    showToast('Copied to clipboard');
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleDownloadCreative = () => {
    if (!generatedCreative?.imageUrl) return;
    const link = document.createElement('a');
    link.href = generatedCreative.imageUrl;
    link.download = `${activeBrand.name.toLowerCase().replace(/\s+/g, '-')}-ad.png`;
    link.click();
    showToast('Ad visual downloaded!');
  };

  const handleSaveAsset = () => {
    if (!generatedCreative) return;
    setSavedAssets((prev) => [generatedCreative, ...prev]);
    showToast('Saved to Creative Library!');
  };

  const handleSendToScheduler = () => {
    if (!generatedCreative) return;
    const newPost = {
      id: `sched-${Date.now()}`,
      brandId: activeBrand.id,
      platform: generatedCreative.platform,
      format: `${generatedCreative.format} (${generatedCreative.ratio})`,
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      time: '18:30',
      status: 'Scheduled',
      caption: `${generatedCreative.primaryText}\n\n${generatedCreative.hashtags}`,
      imageUrl: generatedCreative.imageUrl,
    };
    setSchedule((prev) => [newPost, ...prev]);
    showToast('Added to Social Scheduler!');
    setActiveTab('scheduler');
  };

  // ==========================================================================
  // COMPETITOR SPY STATE
  // ==========================================================================
  const [spyQuery, setSpyQuery] = useState('');
  const [spyResults, setSpyResults] = useState(COMPETITOR_ADS_LIBRARY);

  const handleSpySearch = (e) => {
    e.preventDefault();
    const q = spyQuery.trim();
    if (!q) {
      setSpyResults(COMPETITOR_ADS_LIBRARY);
      return;
    }
    const filtered = COMPETITOR_ADS_LIBRARY.filter(
      (item) =>
        item.competitor.toLowerCase().includes(q.toLowerCase()) ||
        item.niche.toLowerCase().includes(q.toLowerCase()) ||
        item.hook.toLowerCase().includes(q.toLowerCase())
    );
    if (filtered.length > 0) {
      setSpyResults(filtered);
    } else {
      setSpyResults([
        {
          id: `spy-dyn-1-${Date.now()}`,
          competitor: q,
          niche: activeBrand.industry,
          platform: 'Instagram',
          format: 'Reels (9:16)',
          daysRunning: 39,
          estRoas: '4.1x',
          angle: 'Luxury Editorial',
          hook: `Why everyone is talking about ${q}'s newest collection — and how to elevate it even further.`,
          body: `High-contrast studio video with rapid 2-second texture cuts, strong social proof overlay, and direct-to-collection CTA.`,
          cta: 'Shop Now',
        },
        {
          id: `spy-dyn-2-${Date.now()}`,
          competitor: q,
          niche: activeBrand.industry,
          platform: 'TikTok',
          format: 'UGC Video (9:16)',
          daysRunning: 22,
          estRoas: '3.7x',
          angle: 'UGC Testimonial',
          hook: `Honest review after trying ${q} vs. a true boutique atelier experience...`,
          body: `Split-screen creator comparison emphasizing fit, packaging presentation, and value per piece.`,
          cta: 'Discover More',
        },
      ]);
    }
    showToast(`Analyzed winning angles for "${q}"`);
  };

  const handleRecreateCompetitorAd = (ad) => {
    setSelectedPlatform(ad.platform);
    setSelectedAngle(ANGLES.includes(ad.angle) ? ad.angle : 'Luxury Editorial');
    setSelectedFormat(ad.format.includes('9:16') ? 'ugc' : 'static');
    setCustomHook(ad.hook);
    setActiveTab('creator');
    showToast(`Loaded "${ad.competitor}" winning angle into Ad Studio!`);
  };

  // ==========================================================================
  // ADS MANAGER & AI CMO AUDIT STATE
  // ==========================================================================
  const [showNewCampaignModal, setShowNewCampaignModal] = useState(false);
  const [cmoAuditOpen, setCmoAuditOpen] = useState(false);
  const [newCampForm, setNewCampForm] = useState({
    name: '',
    platform: 'Meta',
    objective: 'Conversions (Purchase)',
    dailyBudget: 75,
    angle: 'Luxury Editorial',
  });

  const brandCampaigns = useMemo(
    () => campaigns.filter((c) => c.brandId === activeBrand.id),
    [campaigns, activeBrand.id]
  );

  const metrics = useMemo(() => {
    const totalSpend = brandCampaigns.reduce((sum, c) => sum + c.spend, 0);
    const weightedRoas =
      totalSpend > 0
        ? brandCampaigns.reduce((sum, c) => sum + c.roas * c.spend, 0) / totalSpend
        : 0;
    const avgHook =
      brandCampaigns.length > 0
        ? brandCampaigns.reduce((sum, c) => sum + c.hookRate, 0) / brandCampaigns.length
        : 0;
    const activeCount = brandCampaigns.filter((c) => c.status === 'Active').length;
    return { totalSpend, weightedRoas, avgHook, activeCount };
  }, [brandCampaigns]);

  const handleToggleCampaign = (id) => {
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: c.status === 'Active' ? 'Paused' : 'Active' } : c
      )
    );
  };

  const handleBudgetChange = (id, value) => {
    const num = Math.max(5, Number(value) || 0);
    setCampaigns((prev) => prev.map((c) => (c.id === id ? { ...c, dailyBudget: num } : c)));
  };

  const handleApplyCmoScale = (id) => {
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: 'Active', dailyBudget: Math.round(c.dailyBudget * 1.2) }
          : c
      )
    );
    showToast('AI CMO recommendation applied (+20% budget scale)!');
  };

  // ==========================================================================
  // BRAND KITS, CATALOG SYNC & MODALS STATE
  // ==========================================================================
  const [showNewBrandModal, setShowNewBrandModal] = useState(false);
  const [newBrandForm, setNewBrandForm] = useState({
    name: '',
    website: '',
    productsUrl: '',
    ensemblesUrl: '',
    sitemapUrl: '',
    pixelName: '',
    pixelId: '',
    industry: '',
    primaryColor: '#D4AF37',
    accentColor: '#8B1E3F',
  });

  const [showNewProductModal, setShowNewProductModal] = useState(false);
  const [newProdForm, setNewProdForm] = useState({
    name: '',
    price: '',
    category: '',
    url: '',
    description: '',
    offer: '',
  });
  const [isSyncingCatalog, setIsSyncingCatalog] = useState(false);
  const [catalogFilter, setCatalogFilter] = useState('All');

  const handleSyncCatalogFromSite = () => {
    if (!activeBrand?.website && !activeBrand?.productsUrl && !activeBrand?.sitemapUrl) {
      showToast('Add a website, products, or sitemap URL first.', 'error');
      return;
    }
    setIsSyncingCatalog(true);
    setTimeout(() => {
      const existingNames = new Set(activeBrand.products.map((p) => p.name.toLowerCase()));
      const additions = EXTRA_CATALOG_DISCOVERY.filter(
        (item) => !existingNames.has(item.name.toLowerCase())
      ).map((item, idx) => ({
        ...item,
        id: `sync-${Date.now()}-${idx}`,
        url: item.url || activeBrand.productsUrl || activeBrand.website,
        imageBase64: null,
        imageMime: null,
      }));

      if (additions.length === 0) {
        showToast('Catalog is already synced with all indexed sitemap pieces!');
      } else {
        setBrands((prev) =>
          prev.map((b) =>
            b.id === activeBrand.id ? { ...b, products: [...additions, ...b.products] } : b
          )
        );
        showToast(`Synced ${additions.length} additional pieces from ${activeBrand.website}!`);
      }
      setIsSyncingCatalog(false);
    }, 900);
  };

  // ==========================================================================
  // SCHEDULER MODAL STATE
  // ==========================================================================
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [newPostForm, setNewPostForm] = useState({
    platform: 'Instagram',
    format: 'Reels (9:16)',
    date: '2026-12-15',
    time: '18:00',
    caption: '',
  });

  const brandSchedule = useMemo(
    () => schedule.filter((s) => s.brandId === activeBrand.id),
    [schedule, activeBrand.id]
  );

  // ==========================================================================
  // NAVIGATION CONFIG
  // ==========================================================================
  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Command Center', icon: BarChart3 },
    { id: 'creator', label: 'Ad Creative Studio', icon: Wand2, badge: 'Unlimited' },
    { id: 'spy', label: 'Competitor Ad Spy', icon: Eye },
    { id: 'campaigns', label: 'Ads Manager', icon: Target },
    { id: 'scheduler', label: 'Social Scheduler', icon: Calendar },
    { id: 'brands', label: 'Brand Kits & Catalog', icon: Briefcase },
    { id: 'models', label: 'AI Models & Routing', icon: Cpu, badge: 'BYOK' },
  ];

  // ==========================================================================
  // RENDER
  // ==========================================================================
  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col lg:flex-row font-sans selection:bg-amber-500/30">
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl border shadow-2xl flex items-center gap-2.5 text-xs font-semibold backdrop-blur-md transition-all ${
            toast.type === 'error'
              ? 'bg-rose-950/90 border-rose-500/40 text-rose-200'
              : 'bg-zinc-900/95 border-amber-500/40 text-amber-200'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}

      {/* MOBILE TOP BAR */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-[#111115] border-b border-zinc-800/80 sticky top-0 z-30">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-rose-800 flex items-center justify-center">
            <Crown className="w-4 h-4 text-black" />
          </div>
          <div>
            <span className="text-sm font-bold tracking-tight text-white">AtelierOS</span>
            <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-semibold">
              NO PAYWALL
            </span>
          </div>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* SIDEBAR NAVIGATION */}
      <aside
        className={`${
          mobileMenuOpen ? 'flex' : 'hidden'
        } lg:flex flex-col w-full lg:w-72 shrink-0 bg-[#0E0E12] border-r border-zinc-800/80 p-4 justify-between lg:sticky lg:top-0 lg:h-screen z-20`}
      >
        <div className="space-y-6">
          {/* Logo */}
          <div className="hidden lg:flex items-center justify-between px-2 pt-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-rose-900 flex items-center justify-center shadow-lg shadow-amber-500/10">
                <Crown className="w-5 h-5 text-black" />
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white leading-none">
                  AtelierOS
                </h1>
                <p className="text-[11px] text-zinc-400 mt-0.5">Open Ad Studio</p>
              </div>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold">
              FREE
            </span>
          </div>

          {/* Workspace / Brand Switcher */}
          <div className="rounded-xl bg-[#141419] border border-zinc-800/90 p-3 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-zinc-500">
                Active Workspace
              </span>
              <button
                onClick={() => setShowNewBrandModal(true)}
                className="text-[11px] font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
              >
                <Plus className="w-3 h-3" /> Add Site
              </button>
            </div>
            <select
              value={activeBrandId}
              onChange={(e) => setActiveBrandId(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-700/80 rounded-lg px-2.5 py-2 text-xs font-semibold text-white focus:outline-none focus:border-amber-500"
            >
              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
            <div className="flex items-center justify-between text-[11px] text-zinc-400 px-0.5">
              <span className="truncate max-w-[160px]">
                {activeBrand.website.replace(/^https?:\/\//, '')}
              </span>
              <span className="text-amber-400 font-semibold">
                {activeBrand.products.length} items
              </span>
            </div>
            {activeBrand.pixelId ? (
              <button
                onClick={() => {
                  setActiveTab('dashboard');
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-[10px] hover:bg-emerald-500/15 transition"
              >
                <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Pixel: {activeBrand.pixelName || 'Active'}
                </span>
                <span className="font-mono text-zinc-300">{activeBrand.pixelId}</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setActiveTab('brands');
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400 hover:text-zinc-200 transition"
              >
                <span>No Pixel Connected</span>
                <span className="text-amber-400 font-semibold">+ Connect</span>
              </button>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                    isActive
                      ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900/70 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-zinc-500'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Status */}
        <div className="mt-6 rounded-xl bg-gradient-to-br from-zinc-900 to-[#151116] border border-zinc-800/80 p-3.5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Zero-Paywall Mode Active</span>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed">
            Unlimited ad visuals, scripts, multi-brand workspaces & exports. No credits or subscriptions.
          </p>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* ================================================================ */}
          {/* TAB 1: DASHBOARD / COMMAND CENTER */}
          {/* ================================================================ */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="text-2xl font-bold text-white tracking-tight">
                      {activeBrand.name} — Command Center
                    </h2>
                    {liveDataMeta.isLive ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-[10px] font-bold text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {liveDataMeta.source === 'csv' ? 'REAL CSV DATA' : 'LIVE META API'}
                        {liveDataMeta.lastSynced ? ` · ${liveDataMeta.lastSynced}` : ''}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] font-bold text-amber-300">
                        DEMO DATA · NOT SYNCED YET
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-400 mt-1">
                    Cross-platform ad performance, live pixel telemetry, and store catalog sync.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={openMetaConnectModal}
                    className={`px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition ${
                      liveDataMeta.isLive
                        ? 'bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-500/40 text-emerald-300'
                        : 'bg-zinc-900 hover:bg-zinc-800 border-amber-500/40 text-amber-300'
                    }`}
                  >
                    <Plug className="w-3.5 h-3.5" />
                    {liveDataMeta.isLive ? 'Sync Live Meta API' : 'Connect Live Meta API'}
                  </button>
                  <button
                    onClick={() => setActiveTab('brands')}
                    className="px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-zinc-200 flex items-center gap-1.5"
                  >
                    <Briefcase className="w-3.5 h-3.5 text-amber-400" /> Manage Catalog
                  </button>
                  <button
                    onClick={() => setActiveTab('creator')}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-amber-500/20"
                  >
                    <Wand2 className="w-3.5 h-3.5" /> Create New Ad
                  </button>
                </div>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-2xl bg-[#111115] border border-zinc-800/80 p-5">
                  <div className="flex items-center justify-between text-zinc-400 text-xs font-medium">
                    <span>Total Ad Spend</span>
                    <DollarSign className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="text-2xl font-bold text-white mt-2">
                    ${metrics.totalSpend.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-emerald-400 mt-1">
                    {metrics.activeCount} active campaigns running
                  </div>
                </div>

                <div className="rounded-2xl bg-[#111115] border border-zinc-800/80 p-5">
                  <div className="flex items-center justify-between text-zinc-400 text-xs font-medium">
                    <span>Blended ROAS</span>
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-2xl font-bold text-white mt-2">
                    {metrics.weightedRoas.toFixed(2)}x
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-1">Target benchmark: 3.00x</div>
                </div>

                <div className="rounded-2xl bg-[#111115] border border-zinc-800/80 p-5">
                  <div className="flex items-center justify-between text-zinc-400 text-xs font-medium">
                    <span>Avg 3-Sec Hook Rate</span>
                    <Zap className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="text-2xl font-bold text-white mt-2">
                    {metrics.avgHook.toFixed(1)}%
                  </div>
                  <div className="text-[11px] text-emerald-400 mt-1">Top 15% in luxury retail</div>
                </div>

                <div className="rounded-2xl bg-[#111115] border border-zinc-800/80 p-5">
                  <div className="flex items-center justify-between text-zinc-400 text-xs font-medium">
                    <span>Catalog & Assets</span>
                    <Layers className="w-4 h-4 text-rose-400" />
                  </div>
                  <div className="text-2xl font-bold text-white mt-2">
                    {activeBrand.products.length} Products
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-1">
                    {savedAssets.length} saved ad creatives · {brandSchedule.length} scheduled posts
                  </div>
                </div>
              </div>

              {/* Revenue vs Spend Chart */}
              <div className="rounded-2xl bg-[#111115] border border-zinc-800/80 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-white">7-Day Ad Revenue vs. Spend</h3>
                    <p className="text-xs text-zinc-400">
                      {liveDataMeta.isLive
                        ? 'Real-time daily attribution pulled from your connected Meta account'
                        : 'Sample preview data — click "Connect Live Meta API" above to load your real numbers'}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      liveDataMeta.isLive ? 'text-emerald-400' : 'text-amber-400'
                    }`}
                  >
                    {liveDataMeta.isLive ? 'Live Attribution' : 'Demo Preview'}
                  </span>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.35} />
                          <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8B1E3F" stopOpacity={0.35} />
                          <stop offset="95%" stopColor="#8B1E3F" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
                      <XAxis dataKey="day" stroke="#71717A" fontSize={12} />
                      <YAxis stroke="#71717A" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#18181B',
                          borderColor: '#3F3F46',
                          borderRadius: '12px',
                          fontSize: '12px',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        name="Attributed Revenue ($)"
                        stroke="#D4AF37"
                        strokeWidth={2}
                        fill="url(#revGrad)"
                      />
                      <Area
                        type="monotone"
                        dataKey="spend"
                        name="Ad Spend ($)"
                        stroke="#E11D48"
                        strokeWidth={2}
                        fill="url(#spendGrad)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* LIVE META PIXEL & DATASET TELEMETRY */}
              <div className="rounded-2xl bg-[#111115] border border-zinc-800/80 p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                      <Radio className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-white">Pixel & Dataset Telemetry</h3>
                        {activeBrand.pixelId ? (
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-bold text-emerald-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            ALIVE & HOT
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-zinc-800 text-[10px] font-semibold text-zinc-400">
                            NOT CONNECTED
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        {activeBrand.pixelId ? (
                          <>
                            Dataset{' '}
                            <span className="text-white font-semibold">
                              "{liveDataMeta.pixelLiveName || activeBrand.pixelName || 'ladyluxe'}"
                            </span>{' '}
                            · ID{' '}
                            <span className="font-mono text-amber-300">{activeBrand.pixelId}</span>{' '}
                            {liveDataMeta.pixelLastFired
                              ? `· Last fired: ${liveDataMeta.pixelLastFired}`
                              : liveDataMeta.isLive
                              ? '· Live Graph API Connected'
                              : '· Connect Meta Token for live event counts'}
                          </>
                        ) : (
                          'Add your Meta Pixel / Dataset ID in Brand Kits to track live conversion events.'
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={openMetaConnectModal}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-xs font-semibold text-emerald-300 flex items-center gap-1.5"
                    >
                      <Key className="w-3.5 h-3.5" />
                      {liveDataMeta.isLive ? 'Refresh Live Stats' : 'Pull Live Pixel Stats'}
                    </button>
                    {activeBrand.pixelId && (
                      <>
                        <button
                          onClick={() => handleCopyText(activeBrand.pixelId, 'pixel-id')}
                          className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-zinc-200 flex items-center gap-1.5"
                        >
                          {copiedKey === 'pixel-id' ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-amber-400" />
                          )}
                          Copy ID
                        </button>
                        <button
                          onClick={handleCopyPixelSnippet}
                          className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-zinc-200 flex items-center gap-1.5"
                        >
                          <Code className="w-3.5 h-3.5 text-amber-400" /> Copy Pixel Snippet
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => setActiveTab('brands')}
                      className="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-xs font-semibold text-amber-300"
                    >
                      Configure Pixel
                    </button>
                  </div>
                </div>

                {activeBrand.pixelId && (
                  <>
                    {/* Funnel Event Counters */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                      {Object.entries(pixelFunnel).map(([eventName, count]) => (
                        <div
                          key={eventName}
                          className="rounded-xl bg-zinc-900/80 border border-zinc-800 p-3.5 flex flex-col justify-between"
                        >
                          <span className="text-[11px] font-semibold text-zinc-400">
                            {eventName}
                          </span>
                          <div className="text-lg font-bold text-white mt-1">
                            {count.toLocaleString()}
                          </div>
                          <span className="text-[10px] text-emerald-400 mt-0.5">
                            Deduplicated · Active
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Live Event Stream + Test Triggers */}
                    <div className="rounded-xl bg-zinc-950/70 border border-zinc-800/80 p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white flex items-center gap-2">
                          <Activity className="w-4 h-4 text-emerald-400" />
                          Live Dataset Event Stream ({activeBrand.pixelName})
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] text-zinc-500 mr-1">Test Fire:</span>
                          {['ViewContent', 'AddToCart', 'Purchase'].map((ev) => (
                            <button
                              key={ev}
                              onClick={() => handleFireTestPixelEvent(ev)}
                              className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-[11px] font-semibold text-amber-300 transition"
                            >
                              + {ev}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="divide-y divide-zinc-800/70">
                        {pixelEvents.map((ev) => (
                          <div
                            key={ev.id}
                            className="py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  ev.event === 'Purchase'
                                    ? 'bg-emerald-500/20 text-emerald-300'
                                    : ev.event === 'AddToCart'
                                    ? 'bg-amber-500/20 text-amber-300'
                                    : 'bg-zinc-800 text-zinc-300'
                                }`}
                              >
                                {ev.event}
                              </span>
                              <span className="text-zinc-200 font-medium">{ev.item}</span>
                            </div>
                            <div className="flex items-center gap-3 text-[11px]">
                              <span className="font-bold text-white">{ev.value}</span>
                              <span className="text-zinc-500">{ev.source}</span>
                              <span className="text-zinc-500 font-mono">{ev.time}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* TAB 2: AD CREATIVE STUDIO */}
          {/* ================================================================ */}
          {activeTab === 'creator' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">
                    Ad Creative & Commercial Studio
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Produce Image Ads, Video Commercials, Voiceover Audio, and Style Direction for{' '}
                    <span className="text-amber-400 font-semibold">{activeBrand.name}</span>.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <button
                    onClick={() => setActiveTab('models')}
                    className="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-semibold text-amber-300 flex items-center gap-1.5"
                  >
                    <Cpu className="w-3.5 h-3.5" />
                    Model: {aiConfig.copy.enabled ? aiConfig.copy.model : 'Local Engine'}
                  </button>
                  {activeBrand.pixelId && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-semibold text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Pixel: {activeBrand.pixelName}
                    </span>
                  )}
                </div>
              </div>

              {/* 4-MODALITY PRODUCTION SWITCHER: IMAGE / VIDEO / AUDIO / STYLE */}
              <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#111115] border border-zinc-800/80">
                {[
                  { id: 'image', label: 'Image Ad Studio', icon: ImageIcon },
                  { id: 'video', label: 'Video Commercial', icon: Film },
                  { id: 'audio', label: 'Audio & Voiceover', icon: Volume2 },
                  { id: 'style', label: `Style: ${activeStyle.name}`, icon: Palette },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = studioSubTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setStudioSubTab(tab.id)}
                      className={`flex-1 min-w-[140px] px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition ${
                        active
                          ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/15'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* SUB-TAB A: VIDEO COMMERCIAL PRODUCTION */}
              {studioSubTab === 'video' && (
                <div className="rounded-2xl bg-[#111115] border border-zinc-800/80 p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
                    <div>
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        <Film className="w-4 h-4 text-amber-400" />
                        Commercial Video Director & Prompt Pack
                      </h3>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        Active Video Model:{' '}
                        <span className="text-amber-300 font-mono">{aiConfig.video.model}</span> ·
                        Style: <span className="text-white font-semibold">{activeStyle.name}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {['15s', '30s', '60s'].map((dur) => (
                        <button
                          key={dur}
                          onClick={() => setVideoDuration(dur)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                            videoDuration === dur
                              ? 'bg-amber-500 text-black'
                              : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                          }`}
                        >
                          {dur} Spot
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-5 space-y-4">
                      <div>
                        <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                          Featured Product / Ensemble
                        </label>
                        <select
                          value={selectedProductId}
                          onChange={(e) => setSelectedProductId(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3 py-2.5 text-xs text-white"
                        >
                          {activeBrand.products.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name} ({p.price})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="rounded-xl bg-zinc-900/80 border border-zinc-800 p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] uppercase font-bold text-amber-400">
                            Ready-to-Render Video Prompt ({aiConfig.video.model})
                          </span>
                          <button
                            onClick={() =>
                              handleCopyText(
                                `${videoDuration} luxury commercial spot for ${activeBrand.name} featuring ${
                                  selectedProduct?.name || activeBrand.name
                                }. Visual style: ${activeStyle.name}. Lighting: ${
                                  activeStyle.lighting
                                }. Camera: ${activeStyle.camera}. ${customStyleNotes}`,
                                'video-prompt'
                              )
                            }
                            className="text-xs text-zinc-300 hover:text-white flex items-center gap-1"
                          >
                            {copiedKey === 'video-prompt' ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                            Copy Prompt
                          </button>
                        </div>
                        <p className="text-xs text-zinc-300 leading-relaxed">
                          {videoDuration} luxury commercial spot for {activeBrand.name} featuring{' '}
                          <span className="text-white font-semibold">
                            {selectedProduct?.name || activeBrand.name}
                          </span>
                          . Visual style: {activeStyle.name}. Lighting: {activeStyle.lighting}.
                          Camera: {activeStyle.camera}.{' '}
                          {customStyleNotes && `Extra direction: ${customStyleNotes}`}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          handleGenerateAd('');
                          showToast('Refreshed commercial storyboard scenes!');
                        }}
                        className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs flex items-center justify-center gap-2"
                      >
                        <Sparkles className="w-4 h-4" /> Build {videoDuration} Commercial Storyboard
                      </button>
                    </div>

                    <div className="lg:col-span-7 space-y-3">
                      <div className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                        Scene-by-Scene Shot List ({videoDuration})
                      </div>
                      {(
                        generatedCreative?.ugcScript ||
                        buildAdPackage({
                          brand: activeBrand,
                          product: selectedProduct,
                          platform: selectedPlatform,
                          format: 'Reels / TikTok UGC',
                          angle: selectedAngle,
                          customHook,
                          refineNote: '',
                        }).ugcScript
                      ).map((scene, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl bg-zinc-950/70 border border-zinc-800 p-4 space-y-1.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-amber-400">
                              SCENE 0{idx + 1} · {scene.time}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                              {activeStyle.camera.split(',')[0]}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-200">
                            <span className="text-zinc-500 font-semibold">B-Roll:</span>{' '}
                            {scene.visual}
                          </p>
                          <p className="text-xs text-amber-200/90 italic">
                            <span className="text-zinc-500 not-italic font-semibold">VO:</span>{' '}
                            {scene.audio}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* SUB-TAB B: AUDIO & VOICEOVER STUDIO */}
              {studioSubTab === 'audio' && (
                <div className="rounded-2xl bg-[#111115] border border-zinc-800/80 p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
                    <div>
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        <Mic className="w-4 h-4 text-amber-400" />
                        Commercial Voiceover & Audio Studio
                      </h3>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        Preview scripts out loud instantly or generate studio MP3s via{' '}
                        <span className="font-mono text-amber-300">{aiConfig.audio.model}</span>.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={aiConfig.audio.voice || 'nova'}
                        onChange={(e) => updateAiSlot('audio', { voice: e.target.value })}
                        className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-1.5 text-xs text-white"
                      >
                        {['nova', 'shimmer', 'alloy', 'echo', 'fable', 'onyx'].map((v) => (
                          <option key={v} value={v}>
                            Voice: {v}
                          </option>
                        ))}
                      </select>
                      <select
                        value={audioMood}
                        onChange={(e) => setAudioMood(e.target.value)}
                        className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-1.5 text-xs text-white"
                      >
                        <option>Sultry Cello & Velvet Ambient</option>
                        <option>Parisian Runway Synth</option>
                        <option>Warm Lo-Fi UGC Bed</option>
                        <option>Cinematic Luxury Bass Swell</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-zinc-300 block">
                      Commercial Voiceover Script
                    </label>
                    <textarea
                      rows={4}
                      value={audioScript}
                      onChange={(e) => setAudioScript(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl p-3.5 text-sm text-white leading-relaxed focus:outline-none focus:border-amber-500"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <Music className="w-3.5 h-3.5 text-amber-400" />
                        <span>Suggested Music Bed: {audioMood}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {isSpeaking ? (
                          <button
                            onClick={handleStopVoicePreview}
                            className="px-4 py-2 rounded-xl bg-rose-950/70 border border-rose-500/40 text-rose-300 text-xs font-bold flex items-center gap-1.5"
                          >
                            <Square className="w-3.5 h-3.5" /> Stop Preview
                          </button>
                        ) : (
                          <button
                            onClick={handleBrowserVoicePreview}
                            className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white text-xs font-semibold flex items-center gap-1.5"
                          >
                            <Play className="w-3.5 h-3.5 text-emerald-400" /> Instant Voice Preview
                          </button>
                        )}
                        <button
                          onClick={handleGenerateAiVoiceover}
                          disabled={isGeneratingAudio}
                          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold flex items-center gap-1.5 disabled:opacity-60"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          {isGeneratingAudio ? 'Synthesizing...' : 'Generate Studio MP3 (BYOK)'}
                        </button>
                      </div>
                    </div>

                    {generatedAudioUrl && (
                      <div className="rounded-xl bg-zinc-950 border border-emerald-500/30 p-4 flex flex-wrap items-center justify-between gap-3">
                        <audio controls src={generatedAudioUrl} className="h-9 flex-1 min-w-[220px]" />
                        <a
                          href={generatedAudioUrl}
                          download={`${activeBrand.name.toLowerCase().replace(/\s+/g, '-')}-vo.mp3`}
                          className="px-3.5 py-2 rounded-lg bg-emerald-500 text-black text-xs font-bold flex items-center gap-1.5"
                        >
                          <Download className="w-3.5 h-3.5" /> Download MP3
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* SUB-TAB C: STYLE & ART DIRECTION */}
              {studioSubTab === 'style' && (
                <div className="rounded-2xl bg-[#111115] border border-zinc-800/80 p-6 space-y-5">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Palette className="w-4 h-4 text-amber-400" />
                      Visual & Commercial Style Direction
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Choose an art direction preset—it automatically guides your Image prompts, Video
                      shot lists, and AI Copy tone.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {STYLE_PRESETS.map((st) => {
                      const active = selectedStyleId === st.id;
                      return (
                        <button
                          key={st.id}
                          onClick={() => {
                            setSelectedStyleId(st.id);
                            showToast(`Style locked: ${st.name}`);
                          }}
                          className={`text-left rounded-2xl p-4 border transition space-y-2.5 ${
                            active
                              ? 'bg-amber-500/10 border-amber-500/60'
                              : 'bg-zinc-900/70 border-zinc-800 hover:border-zinc-700'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-white">{st.name}</span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-800 text-amber-300 font-semibold">
                              {st.badge}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            {st.palette.map((hex) => (
                              <span
                                key={hex}
                                className="w-5 h-5 rounded-full border border-white/15"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                          <p className="text-[11px] text-zinc-400 leading-relaxed">
                            <strong className="text-zinc-300">Lighting:</strong> {st.lighting}
                          </p>
                          <p className="text-[11px] text-zinc-400 leading-relaxed">
                            <strong className="text-zinc-300">Camera:</strong> {st.camera}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                      Custom Art Direction / Negative Prompt Modifiers (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={customStyleNotes}
                      onChange={(e) => setCustomStyleNotes(e.target.value)}
                      placeholder="e.g., Always include matte black house box with gold foil seal, avoid bright neon backgrounds..."
                      className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3 py-2.5 text-xs text-white resize-none focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
              )}

              {/* SUB-TAB D: IMAGE AD STUDIO (DEFAULT) */}
              {studioSubTab === 'image' && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                {/* Left Config Panel */}
                <div className="xl:col-span-5 rounded-2xl bg-[#111115] border border-zinc-800/80 p-5 space-y-5">
                  {/* Product Selector */}
                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                      1. Select Product / Ensemble
                    </label>
                    <select
                      value={selectedProductId}
                      onChange={(e) => setSelectedProductId(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    >
                      {activeBrand.products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.price}) — {p.category}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Platform Selector */}
                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                      2. Target Ad Platform
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {PLATFORMS.map((p) => (
                        <button
                          key={p}
                          onClick={() => setSelectedPlatform(p)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                            selectedPlatform === p
                              ? 'bg-amber-500 text-black'
                              : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Format Selector */}
                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                      3. Creative Format & Aspect Ratio
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {FORMATS.map((f) => {
                        const Icon = f.icon;
                        const active = selectedFormat === f.id;
                        return (
                          <button
                            key={f.id}
                            onClick={() => setSelectedFormat(f.id)}
                            className={`p-2.5 rounded-xl border text-left transition flex items-center gap-2.5 ${
                              active
                                ? 'bg-amber-500/15 border-amber-500/50 text-amber-200'
                                : 'bg-zinc-900/70 border-zinc-800 text-zinc-400 hover:text-white'
                            }`}
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            <div>
                              <div className="text-xs font-semibold leading-tight">{f.label}</div>
                              <div className="text-[10px] opacity-70">{f.ratio}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Creative Angle */}
                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                      4. Winning Ad Angle
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {ANGLES.map((angle) => (
                        <button
                          key={angle}
                          onClick={() => setSelectedAngle(angle)}
                          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition ${
                            selectedAngle === angle
                              ? 'bg-rose-900/60 text-rose-200 border border-rose-500/40'
                              : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                          }`}
                        >
                          {angle}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Optional Product Photo Upload */}
                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1.5">
                      5. Product Photo Overlay (Optional)
                    </label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="flex-1 px-3 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-dashed border-zinc-700 text-xs text-zinc-300 flex items-center justify-center gap-2"
                      >
                        <Upload className="w-3.5 h-3.5 text-amber-400" />
                        {uploadedImage ? 'Replace Product Photo' : 'Upload Product Photo'}
                      </button>
                      {uploadedImage && (
                        <button
                          onClick={() => setUploadedImage(null)}
                          className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-rose-400"
                          title="Remove photo"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Custom Hook & Text Overlay Toggle */}
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-zinc-300 block mb-1">
                        Custom Hook / Promo Direction (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={customHook}
                        onChange={(e) => setCustomHook(e.target.value)}
                        placeholder="e.g., Highlight numbered Midnight Collection release & free Circle VIP access..."
                        className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3 py-2 text-xs text-white resize-none focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <label className="flex items-center justify-between cursor-pointer bg-zinc-900/60 border border-zinc-800 rounded-xl px-3 py-2.5">
                      <span className="text-xs text-zinc-300 font-medium">
                        Render Typography & Price CTA on Image
                      </span>
                      <input
                        type="checkbox"
                        checked={showTextOverlay}
                        onChange={(e) => setShowTextOverlay(e.target.checked)}
                        className="accent-amber-500 w-4 h-4"
                      />
                    </label>
                  </div>

                  <button
                    onClick={() => handleGenerateAd('')}
                    disabled={isGenerating}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-black font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 disabled:opacity-60 transition"
                  >
                    <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                    {isGenerating ? 'Rendering Studio Ad...' : 'Generate Ad Creative & Copy'}
                  </button>
                </div>

                {/* Right Output Preview Panel */}
                <div className="xl:col-span-7 rounded-2xl bg-[#111115] border border-zinc-800/80 p-5 flex flex-col justify-between space-y-5">
                  {!generatedCreative ? (
                    <div className="flex-1 min-h-[460px] flex flex-col items-center justify-center text-center p-8 border border-dashed border-zinc-800 rounded-xl bg-zinc-950/50">
                      <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-4">
                        <Wand2 className="w-7 h-7 text-amber-400" />
                      </div>
                      <h3 className="text-base font-bold text-white">
                        Ready to Create for {activeBrand.name}
                      </h3>
                      <p className="text-xs text-zinc-400 max-w-md mt-1.5 leading-relaxed">
                        Choose an ensemble or product on the left and click{' '}
                        <span className="text-amber-400 font-semibold">
                          Generate Ad Creative & Copy
                        </span>{' '}
                        to render a downloadable visual, A/B hooks, UGC script, and pixel-tracked UTM link.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {/* Action Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-800">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 text-xs font-bold">
                            {generatedCreative.platform}
                          </span>
                          <span className="text-xs text-zinc-400">
                            {generatedCreative.format} ({generatedCreative.ratio})
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            onClick={handleDownloadCreative}
                            className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-semibold text-white flex items-center gap-1.5"
                          >
                            <Download className="w-3.5 h-3.5 text-amber-400" /> Download PNG
                          </button>
                          <button
                            onClick={handleSaveAsset}
                            className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-semibold text-white flex items-center gap-1.5"
                          >
                            <Layers className="w-3.5 h-3.5 text-amber-400" /> Save
                          </button>
                          <button
                            onClick={handleSendToScheduler}
                            className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold flex items-center gap-1.5"
                          >
                            <Calendar className="w-3.5 h-3.5" /> Schedule
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                        {/* Rendered Ad Image */}
                        <div className="md:col-span-5 space-y-3">
                          <div className="rounded-xl overflow-hidden border border-zinc-800 bg-black">
                            <img
                              src={generatedCreative.imageUrl}
                              alt="Generated Ad Creative"
                              className="w-full h-auto object-contain"
                            />
                          </div>

                          {/* Iterative Refine Input */}
                          <div className="flex gap-1.5">
                            <input
                              type="text"
                              value={refineInput}
                              onChange={(e) => setRefineInput(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && refineInput.trim()) {
                                  handleGenerateAd(refineInput);
                                }
                              }}
                              placeholder="Refine (e.g. shorter, urgent, VIP)..."
                              className="flex-1 bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                            />
                            <button
                              onClick={() => handleGenerateAd(refineInput)}
                              className="px-3 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-amber-300 text-xs font-semibold flex items-center gap-1"
                            >
                              <Sliders className="w-3.5 h-3.5" /> Refine
                            </button>
                          </div>
                        </div>

                        {/* Ad Copy, UTM Link, Hooks & Script */}
                        <div className="md:col-span-7 space-y-4">
                          {/* Primary Ad Text */}
                          <div className="rounded-xl bg-zinc-900/80 border border-zinc-800 p-3.5 space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] uppercase tracking-wider font-bold text-amber-400">
                                Primary Ad Copy
                              </span>
                              <button
                                onClick={() =>
                                  handleCopyText(
                                    `${generatedCreative.primaryText}\n\n${generatedCreative.hashtags}`,
                                    'primary'
                                  )
                                }
                                className="text-xs text-zinc-400 hover:text-white flex items-center gap-1"
                              >
                                {copiedKey === 'primary' ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                                Copy
                              </button>
                            </div>
                            <p className="text-xs text-zinc-200 whitespace-pre-line leading-relaxed">
                              {generatedCreative.primaryText}
                            </p>
                            <p className="text-[11px] text-amber-400/80">
                              {generatedCreative.hashtags}
                            </p>
                          </div>

                          {/* Headline & CTA */}
                          <div className="grid grid-cols-2 gap-2.5">
                            <div className="rounded-xl bg-zinc-900/80 border border-zinc-800 p-3">
                              <div className="text-[10px] uppercase text-zinc-500 font-semibold">
                                Headline
                              </div>
                              <div className="text-xs font-bold text-white mt-1">
                                {generatedCreative.headline}
                              </div>
                            </div>
                            <div className="rounded-xl bg-zinc-900/80 border border-zinc-800 p-3">
                              <div className="text-[10px] uppercase text-zinc-500 font-semibold">
                                CTA Button
                              </div>
                              <div className="text-xs font-bold text-amber-400 mt-1">
                                {generatedCreative.cta}
                              </div>
                            </div>
                          </div>

                          {/* Pixel-Ready UTM Tracking Link */}
                          <div className="rounded-xl bg-zinc-900/80 border border-zinc-800 p-3 space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-400">
                                Pixel-Tracked Destination URL{' '}
                                {activeBrand.pixelId ? `(${activeBrand.pixelName})` : ''}
                              </span>
                              <button
                                onClick={() =>
                                  handleCopyText(
                                    `${generatedCreative.targetUrl}?utm_source=${generatedCreative.platform.toLowerCase()}&utm_medium=paid_social&utm_campaign=${encodeURIComponent(
                                      generatedCreative.angle.toLowerCase().replace(/\s+/g, '_')
                                    )}`,
                                    'utm'
                                  )
                                }
                                className="text-[11px] text-zinc-400 hover:text-white flex items-center gap-1"
                              >
                                {copiedKey === 'utm' ? (
                                  <Check className="w-3 h-3 text-emerald-400" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                                Copy UTM
                              </button>
                            </div>
                            <div className="text-[11px] font-mono text-zinc-400 truncate">
                              {generatedCreative.targetUrl}?utm_source=
                              {generatedCreative.platform.toLowerCase()}&utm_medium=paid_social
                            </div>
                          </div>

                          {/* A/B Hook Variations */}
                          <div className="rounded-xl bg-zinc-900/80 border border-zinc-800 p-3.5 space-y-2">
                            <div className="text-[11px] uppercase tracking-wider font-bold text-zinc-400">
                              A/B Scroll-Stopping Hooks
                            </div>
                            <ul className="space-y-1.5">
                              {generatedCreative.hookVariations.map((h, i) => (
                                <li
                                  key={i}
                                  className="text-xs text-zinc-300 flex items-start gap-2"
                                >
                                  <span className="text-amber-400 font-bold">0{i + 1}.</span>
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Shot-by-Shot UGC / Reels Script */}
                          <div className="rounded-xl bg-zinc-900/80 border border-zinc-800 p-3.5 space-y-2">
                            <div className="text-[11px] uppercase tracking-wider font-bold text-rose-400">
                              Shot-by-Shot Reels / TikTok UGC Script
                            </div>
                            <div className="space-y-2">
                              {generatedCreative.ugcScript.map((scene, idx) => (
                                <div
                                  key={idx}
                                  className="text-xs bg-zinc-950/70 border border-zinc-800/80 rounded-lg p-2.5"
                                >
                                  <div className="text-[10px] font-bold text-amber-400">
                                    {scene.time}
                                  </div>
                                  <div className="text-zinc-400 mt-0.5">
                                    <span className="text-zinc-200 font-semibold">Visual:</span>{' '}
                                    {scene.visual}
                                  </div>
                                  <div className="text-zinc-300 mt-0.5 italic">{scene.audio}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              )}

              {/* Saved Assets Strip */}
              {savedAssets.length > 0 && (
                <div className="rounded-2xl bg-[#111115] border border-zinc-800/80 p-5 space-y-3">
                  <h3 className="text-sm font-bold text-white">
                    Saved Creative Library ({savedAssets.length})
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                    {savedAssets.map((asset) => (
                      <div
                        key={asset.id}
                        onClick={() => setGeneratedCreative(asset)}
                        className="cursor-pointer rounded-xl overflow-hidden border border-zinc-800 hover:border-amber-500/60 bg-zinc-900 transition"
                      >
                        <img
                          src={asset.imageUrl}
                          alt={asset.productName}
                          className="w-full h-36 object-cover"
                        />
                        <div className="p-2">
                          <div className="text-[11px] font-bold text-white truncate">
                            {asset.productName}
                          </div>
                          <div className="text-[10px] text-zinc-400">
                            {asset.platform} · {asset.createdAt}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================================================================ */}
          {/* TAB 3: COMPETITOR AD SPY & RECREATOR */}
          {/* ================================================================ */}
          {activeTab === 'spy' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">
                  Competitor Ad Spy & Recreator
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Inspect long-running winning angles in lingerie or any niche and clone the structure for{' '}
                  <span className="text-amber-400 font-semibold">{activeBrand.name}</span> in 1 click.
                </p>
              </div>

              <form onSubmit={handleSpySearch} className="flex gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={spyQuery}
                    onChange={(e) => setSpyQuery(e.target.value)}
                    placeholder="Search competitor brand or niche (e.g., Agent Provocateur, La Perla, Honey Birdette)..."
                    className="w-full bg-[#111115] border border-zinc-800 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs"
                >
                  Analyze Ads
                </button>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {spyResults.map((ad) => (
                  <div
                    key={ad.id}
                    className="rounded-2xl bg-[#111115] border border-zinc-800/80 p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-sm font-bold text-white">{ad.competitor}</h3>
                          <span className="text-[11px] text-zinc-400">
                            {ad.platform} · {ad.format}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-semibold">
                            Active {ad.daysRunning}d
                          </span>
                          <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 font-semibold">
                            Est. {ad.estRoas}
                          </span>
                        </div>
                      </div>
                      <div className="rounded-xl bg-zinc-900/80 border border-zinc-800 p-3">
                        <div className="text-[10px] uppercase text-amber-400 font-bold mb-1">
                          Winning Hook ({ad.angle})
                        </div>
                        <p className="text-xs text-white font-medium">“{ad.hook}”</p>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">{ad.body}</p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                      <span className="text-[11px] text-zinc-500">CTA: {ad.cta}</span>
                      <button
                        onClick={() => handleRecreateCompetitorAd(ad)}
                        className="px-3.5 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-1.5 transition"
                      >
                        <Wand2 className="w-3.5 h-3.5" /> Recreate for {activeBrand.name}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* TAB 4: ADS MANAGER & AI CMO AUDIT */}
          {/* ================================================================ */}
          {activeTab === 'campaigns' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">
                    Cross-Platform Ads Manager
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Manage active campaigns, adjust daily budgets inline, and run AI CMO scaling audits.
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={openMetaConnectModal}
                    className="px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Plug className="w-3.5 h-3.5" /> Sync Meta / CSV
                  </button>
                  <button
                    onClick={() => setCmoAuditOpen(!cmoAuditOpen)}
                    className="px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> AI CMO Optimize
                  </button>
                  <button
                    onClick={() => setShowNewCampaignModal(true)}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" /> New Campaign
                  </button>
                </div>
              </div>

              {/* AI CMO Audit Drawer */}
              {cmoAuditOpen && (
                <div className="rounded-2xl bg-gradient-to-br from-amber-500/10 via-[#141218] to-rose-950/20 border border-amber-500/30 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
                      <Sparkles className="w-4 h-4" /> AI CMO Scaling Audit — {activeBrand.name}
                    </div>
                    <button
                      onClick={() => setCmoAuditOpen(false)}
                      className="text-zinc-400 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {brandCampaigns.map((c) => (
                      <div
                        key={c.id}
                        className="rounded-xl bg-zinc-950/70 border border-zinc-800 p-3.5 flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="text-xs font-bold text-white">{c.name}</div>
                          <p className="text-[11px] text-zinc-400 mt-0.5">
                            {c.roas >= 4.0
                              ? `High ROAS (${c.roas}x) & strong Hook Rate (${c.hookRate}%). Ready to scale daily budget by +20%.`
                              : `Solid ROAS (${c.roas}x). Test 2 new UGC hooks from Ad Studio to push CTR above 3.5%.`}
                          </p>
                        </div>
                        {c.roas >= 4.0 && (
                          <button
                            onClick={() => handleApplyCmoScale(c.id)}
                            className="shrink-0 px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold"
                          >
                            Apply +20%
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Campaigns Table */}
              <div className="rounded-2xl bg-[#111115] border border-zinc-800/80 overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[760px]">
                  <thead>
                    <tr className="border-b border-zinc-800 text-[11px] uppercase tracking-wider text-zinc-500">
                      <th className="p-4">Status</th>
                      <th className="p-4">Campaign</th>
                      <th className="p-4">Platform</th>
                      <th className="p-4">Daily Budget</th>
                      <th className="p-4">Spend</th>
                      <th className="p-4">ROAS</th>
                      <th className="p-4">Hook Rate</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60 text-xs">
                    {brandCampaigns.map((camp) => (
                      <tr key={camp.id} className="hover:bg-zinc-900/40">
                        <td className="p-4">
                          <button
                            onClick={() => handleToggleCampaign(camp.id)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                              camp.status === 'Active'
                                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                                : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                            }`}
                          >
                            {camp.status === 'Active' ? (
                              <Play className="w-3 h-3" />
                            ) : (
                              <Pause className="w-3 h-3" />
                            )}
                            {camp.status}
                          </button>
                        </td>
                        <td className="p-4">
                          <div className="font-bold text-white">{camp.name}</div>
                          <div className="text-[11px] text-zinc-500">
                            {camp.objective} · {camp.angle}
                          </div>
                        </td>
                        <td className="p-4 font-semibold text-zinc-300">{camp.platform}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-1">
                            <span className="text-zinc-500">$</span>
                            <input
                              type="number"
                              value={camp.dailyBudget}
                              onChange={(e) => handleBudgetChange(camp.id, e.target.value)}
                              className="w-20 bg-zinc-900 border border-zinc-700 rounded-lg px-2 py-1 text-xs text-white"
                            />
                          </div>
                        </td>
                        <td className="p-4 text-zinc-300">${camp.spend.toLocaleString()}</td>
                        <td className="p-4 font-bold text-emerald-400">{camp.roas.toFixed(1)}x</td>
                        <td className="p-4 text-amber-300 font-semibold">{camp.hookRate}%</td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => {
                              setCampaigns((prev) => prev.filter((c) => c.id !== camp.id));
                              showToast('Campaign removed');
                            }}
                            className="text-zinc-500 hover:text-rose-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* TAB 5: SOCIAL SCHEDULER & LOCALIZATION */}
          {/* ================================================================ */}
          {activeTab === 'scheduler' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">
                    Social Scheduler & Localization
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Queue multi-platform posts for{' '}
                    <span className="text-amber-400 font-semibold">{activeBrand.name}</span> and localize
                    captions in 1 click.
                  </p>
                </div>
                <button
                  onClick={() => setShowNewPostModal(true)}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" /> Schedule Post
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {brandSchedule.map((post) => (
                  <div
                    key={post.id}
                    className="rounded-2xl bg-[#111115] border border-zinc-800/80 p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 text-[11px] font-bold">
                          {post.platform} · {post.format}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            post.status === 'Scheduled'
                              ? 'bg-emerald-500/15 text-emerald-400'
                              : 'bg-zinc-800 text-zinc-400'
                          }`}
                        >
                          {post.status}
                        </span>
                      </div>

                      {post.imageUrl && (
                        <img
                          src={post.imageUrl}
                          alt="Scheduled visual"
                          className="w-full h-40 object-cover rounded-xl border border-zinc-800"
                        />
                      )}

                      <p className="text-xs text-zinc-300 leading-relaxed whitespace-pre-line">
                        {post.caption}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-zinc-800">
                      <div className="flex items-center justify-between text-[11px] text-zinc-500">
                        <span>
                          {post.date} at {post.time}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleCopyText(post.caption, post.id)}
                            className="text-zinc-400 hover:text-white"
                            title="Copy caption"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              setSchedule((prev) => prev.filter((s) => s.id !== post.id));
                              showToast('Scheduled post deleted');
                            }}
                            className="text-zinc-500 hover:text-rose-400"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* 1-Click Localization Bar */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Languages className="w-3.5 h-3.5 text-amber-400 mr-1" />
                        {['French', 'Spanish', 'Italian', 'Japanese'].map((lang) => (
                          <button
                            key={lang}
                            onClick={() => {
                              setSchedule((prev) =>
                                prev.map((s) =>
                                  s.id === post.id
                                    ? { ...s, caption: localizeCaption(s.caption, lang) }
                                    : s
                                )
                              );
                              showToast(`Localized caption to ${lang}!`);
                            }}
                            className="text-[10px] px-2 py-1 rounded-md bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300"
                          >
                            {lang}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* TAB 6: BRAND KITS & CATALOG */}
          {/* ================================================================ */}
          {activeTab === 'brands' && (
            <div className="space-y-6">
              {/* Active Brand DNA Editor */}
              <div className="rounded-2xl bg-[#111115] border border-zinc-800/80 p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold"
                      style={{
                        background: `linear-gradient(135deg, ${activeBrand.primaryColor}, ${activeBrand.accentColor})`,
                      }}
                    >
                      {activeBrand.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">{activeBrand.name}</h3>
                      <a
                        href={activeBrand.website}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1"
                      >
                        {activeBrand.website} <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={handleSyncCatalogFromSite}
                    disabled={isSyncingCatalog}
                    className="px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-semibold flex items-center gap-2 transition disabled:opacity-60"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isSyncingCatalog ? 'animate-spin' : ''}`} />
                    {isSyncingCatalog ? 'Scanning Site & Sitemap...' : 'Sync More Products from Site'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-400 block mb-1">
                      Brand Name
                    </label>
                    <input
                      type="text"
                      value={activeBrand.name}
                      onChange={(e) =>
                        setBrands((prev) =>
                          prev.map((b) =>
                            b.id === activeBrand.id ? { ...b, name: e.target.value } : b
                          )
                        )
                      }
                      className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-400 block mb-1">
                      Main Website URL
                    </label>
                    <input
                      type="text"
                      value={activeBrand.website}
                      onChange={(e) =>
                        setBrands((prev) =>
                          prev.map((b) =>
                            b.id === activeBrand.id ? { ...b, website: e.target.value } : b
                          )
                        )
                      }
                      className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-400 block mb-1">
                      Products Listing URL
                    </label>
                    <input
                      type="text"
                      value={activeBrand.productsUrl || ''}
                      placeholder="https://ladyluxeclub.com/products"
                      onChange={(e) =>
                        setBrands((prev) =>
                          prev.map((b) =>
                            b.id === activeBrand.id ? { ...b, productsUrl: e.target.value } : b
                          )
                        )
                      }
                      className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-400 block mb-1">
                      Featured Ensembles / Collections URL
                    </label>
                    <input
                      type="text"
                      value={activeBrand.ensemblesUrl || ''}
                      placeholder="https://ladyluxeclub.com/ensembles"
                      onChange={(e) =>
                        setBrands((prev) =>
                          prev.map((b) =>
                            b.id === activeBrand.id ? { ...b, ensemblesUrl: e.target.value } : b
                          )
                        )
                      }
                      className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-400 block mb-1">
                      Sitemap XML URL
                    </label>
                    <input
                      type="text"
                      value={activeBrand.sitemapUrl || ''}
                      placeholder="https://ladyluxeclub.com/sitemap.xml"
                      onChange={(e) =>
                        setBrands((prev) =>
                          prev.map((b) =>
                            b.id === activeBrand.id ? { ...b, sitemapUrl: e.target.value } : b
                          )
                        )
                      }
                      className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-400 block mb-1">
                      Meta Pixel / Dataset Name
                    </label>
                    <input
                      type="text"
                      value={activeBrand.pixelName || ''}
                      placeholder="ladyluxe"
                      onChange={(e) =>
                        setBrands((prev) =>
                          prev.map((b) =>
                            b.id === activeBrand.id ? { ...b, pixelName: e.target.value } : b
                          )
                        )
                      }
                      className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-400 block mb-1">
                      Meta Pixel / Dataset ID
                    </label>
                    <input
                      type="text"
                      value={activeBrand.pixelId || ''}
                      placeholder="2270741986825617"
                      onChange={(e) =>
                        setBrands((prev) =>
                          prev.map((b) =>
                            b.id === activeBrand.id
                              ? {
                                  ...b,
                                  pixelId: e.target.value,
                                  pixelStatus: e.target.value.trim()
                                    ? 'Alive & Hot'
                                    : 'Not Connected',
                                }
                              : b
                          )
                        )
                      }
                      className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3 py-2 text-sm font-mono text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-400 block mb-1">
                      Brand Voice & Tone
                    </label>
                    <input
                      type="text"
                      value={activeBrand.tone}
                      onChange={(e) =>
                        setBrands((prev) =>
                          prev.map((b) =>
                            b.id === activeBrand.id ? { ...b, tone: e.target.value } : b
                          )
                        )
                      }
                      className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-zinc-400 block mb-1">
                      Target Audience
                    </label>
                    <input
                      type="text"
                      value={activeBrand.audience}
                      onChange={(e) =>
                        setBrands((prev) =>
                          prev.map((b) =>
                            b.id === activeBrand.id ? { ...b, audience: e.target.value } : b
                          )
                        )
                      }
                      className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3 py-2 text-sm text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Product Catalog List */}
              <div className="rounded-2xl bg-[#111115] border border-zinc-800/80 p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-white">
                      Products & Featured Ensembles ({activeBrand.products.length})
                    </h3>
                    <p className="text-xs text-zinc-400">
                      Synced with your site endpoints and ready for 1-click ad generation
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {['All', ...Array.from(new Set(activeBrand.products.map((p) => p.category)))].map(
                      (cat) => (
                        <button
                          key={cat}
                          onClick={() => setCatalogFilter(cat)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                            catalogFilter === cat
                              ? 'bg-amber-500 text-black font-bold'
                              : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                          }`}
                        >
                          {cat}
                        </button>
                      )
                    )}
                    <button
                      onClick={() => setShowNewProductModal(true)}
                      className="px-3.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5 text-amber-400" /> Add Product
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {activeBrand.products
                    .filter((p) => catalogFilter === 'All' || p.category === catalogFilter)
                    .map((prod) => (
                      <div
                        key={prod.id}
                        className="rounded-xl bg-zinc-900/80 border border-zinc-800 p-4 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[11px] font-semibold text-amber-400">
                              {prod.category}
                            </span>
                            <span className="text-xs font-bold text-white">{prod.price}</span>
                          </div>
                          <h4 className="text-sm font-bold text-white">{prod.name}</h4>
                          <p className="text-xs text-zinc-400 mt-1">{prod.description}</p>
                          {prod.offer && (
                            <div className="mt-2 text-[11px] px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/20">
                              {prod.offer}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
                          <button
                            onClick={() => {
                              setSelectedProductId(prod.id);
                              setActiveTab('creator');
                            }}
                            className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
                          >
                            <Wand2 className="w-3.5 h-3.5" /> Create Ad
                          </button>
                          <div className="flex items-center gap-2">
                            {prod.url && (
                              <a
                                href={prod.url}
                                target="_blank"
                                rel="noreferrer"
                                className="text-zinc-500 hover:text-amber-300"
                                title="Open product page"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                            <button
                              onClick={() => {
                                setBrands((prev) =>
                                  prev.map((b) =>
                                    b.id === activeBrand.id
                                      ? {
                                          ...b,
                                          products: b.products.filter((p) => p.id !== prod.id),
                                        }
                                      : b
                                  )
                                );
                                showToast('Product removed');
                              }}
                              className="text-zinc-500 hover:text-rose-400"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* TAB 7: AI MODELS & ROUTING (OPENAI-COMPATIBLE BYOK) */}
          {/* ================================================================ */}
          {activeTab === 'models' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">
                    AI Models & OpenAI-Compatible Routing
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Configure different OpenAI-compatible endpoints & models for Copy, Images,
                    Video, and Audio. Keys stay 100% private in your browser.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-semibold text-emerald-400">
                  <ShieldCheck className="w-3.5 h-3.5" /> Local-Only BYOK · Zero Paywall
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {(['copy', 'image', 'video', 'audio']).map((slot) => {
                  const cfg = aiConfig[slot];
                  const SlotIcon =
                    slot === 'copy'
                      ? FileText
                      : slot === 'image'
                      ? ImageIcon
                      : slot === 'video'
                      ? Film
                      : Volume2;
                  return (
                    <div
                      key={slot}
                      className="rounded-2xl bg-[#111115] border border-zinc-800/80 p-5 space-y-4"
                    >
                      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
                            <SlotIcon className="w-4 h-4 text-amber-400" />
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-white">{cfg.label}</h3>
                            <span className="text-[11px] text-zinc-400">
                              {cfg.enabled ? `Live: ${cfg.provider}` : 'Using Local Fallback Engine'}
                            </span>
                          </div>
                        </div>
                        <label className="flex items-center gap-2 text-xs font-semibold text-zinc-300 cursor-pointer">
                          <span>Active</span>
                          <input
                            type="checkbox"
                            checked={cfg.enabled}
                            onChange={(e) => updateAiSlot(slot, { enabled: e.target.checked })}
                            className="accent-amber-500 w-4 h-4"
                          />
                        </label>
                      </div>

                      {/* 1-Click Provider Presets */}
                      <div className="flex flex-wrap gap-1.5">
                        {PROVIDER_PRESETS.map((preset) => (
                          <button
                            key={preset.name}
                            onClick={() => applyProviderPreset(slot, preset)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
                              cfg.provider === preset.name
                                ? 'bg-amber-500 text-black'
                                : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                            }`}
                          >
                            {preset.name}
                          </button>
                        ))}
                      </div>

                      <div className="space-y-3">
                        <div>
                          <label className="text-[11px] font-semibold text-zinc-400 block mb-1">
                            OpenAI-Compatible Base URL
                          </label>
                          <input
                            type="text"
                            value={cfg.baseUrl}
                            onChange={(e) => updateAiSlot(slot, { baseUrl: e.target.value })}
                            placeholder="https://api.openai.com/v1"
                            className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3 py-2 text-xs font-mono text-white"
                          />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="text-[11px] font-semibold text-zinc-400 block mb-1">
                              Model ID
                            </label>
                            <input
                              type="text"
                              value={cfg.model}
                              onChange={(e) => updateAiSlot(slot, { model: e.target.value })}
                              placeholder="gpt-4o"
                              className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3 py-2 text-xs font-mono text-white"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] font-semibold text-zinc-400 block mb-1">
                              API Key (Local Only)
                            </label>
                            <input
                              type="password"
                              value={cfg.apiKey}
                              onChange={(e) => updateAiSlot(slot, { apiKey: e.target.value })}
                              placeholder="sk-... (optional for Ollama)"
                              className="w-full bg-zinc-900 border border-zinc-700/80 rounded-xl px-3 py-2 text-xs font-mono text-white"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
                        <span className="text-[11px] text-zinc-500">
                          {cfg.apiKey ? 'Key saved locally' : 'No key set (uses local fallback)'}
                        </span>
                        <button
                          onClick={() => handleTestAiSlot(slot)}
                          disabled={testingModelSlot === slot}
                          className="px-3.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-semibold text-amber-300 flex items-center gap-1.5"
                        >
                          <RefreshCw
                            className={`w-3.5 h-3.5 ${
                              testingModelSlot === slot ? 'animate-spin' : ''
                            }`}
                          />
                          {testingModelSlot === slot ? 'Testing...' : 'Test Endpoint'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ==================================================================== */}
      {/* MODAL: ADD NEW PRODUCT */}
      {/* ==================================================================== */}
      {showNewProductModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-[#141419] border border-zinc-800 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Add Product to {activeBrand.name}</h3>
              <button
                onClick={() => setShowNewProductModal(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Product / Ensemble Name"
                value={newProdForm.name}
                onChange={(e) => setNewProdForm({ ...newProdForm, name: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Price (e.g., $125.00)"
                  value={newProdForm.price}
                  onChange={(e) => setNewProdForm({ ...newProdForm, price: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
                />
                <input
                  type="text"
                  placeholder="Category (e.g., Featured Ensemble)"
                  value={newProdForm.category}
                  onChange={(e) => setNewProdForm({ ...newProdForm, category: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
                />
              </div>
              <input
                type="text"
                placeholder="Product URL (e.g., https://ladyluxeclub.com/products)"
                value={newProdForm.url}
                onChange={(e) => setNewProdForm({ ...newProdForm, url: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
              />
              <textarea
                rows={3}
                placeholder="Product description, fabrics, key benefits..."
                value={newProdForm.description}
                onChange={(e) => setNewProdForm({ ...newProdForm, description: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white resize-none"
              />
              <input
                type="text"
                placeholder="Current Offer / Promo (Optional)"
                value={newProdForm.offer}
                onChange={(e) => setNewProdForm({ ...newProdForm, offer: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowNewProductModal(false)}
                className="px-4 py-2 rounded-xl bg-zinc-800 text-xs font-medium text-zinc-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!newProdForm.name.trim()) {
                    showToast('Product name is required.', 'error');
                    return;
                  }
                  const prod = {
                    id: `prod-${Date.now()}`,
                    name: newProdForm.name.trim(),
                    price: newProdForm.price.trim() || '$99.00',
                    category: newProdForm.category.trim() || 'Collection',
                    url: newProdForm.url.trim() || activeBrand.productsUrl || activeBrand.website,
                    description: newProdForm.description.trim() || 'Signature piece.',
                    offer: newProdForm.offer.trim(),
                    imageBase64: null,
                    imageMime: null,
                  };
                  setBrands((prev) =>
                    prev.map((b) =>
                      b.id === activeBrand.id ? { ...b, products: [prod, ...b.products] } : b
                    )
                  );
                  setShowNewProductModal(false);
                  setNewProdForm({
                    name: '',
                    price: '',
                    category: '',
                    url: '',
                    description: '',
                    offer: '',
                  });
                  showToast('Product added to catalog!');
                }}
                className="px-5 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs"
              >
                Save Product
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL: ADD NEW BRAND / WEBSITE */}
      {/* ==================================================================== */}
      {showNewBrandModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-[#141419] border border-zinc-800 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Add Website / Brand Workspace</h3>
              <button
                onClick={() => setShowNewBrandModal(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Brand Name"
                value={newBrandForm.name}
                onChange={(e) => setNewBrandForm({ ...newBrandForm, name: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
              />
              <input
                type="text"
                placeholder="Website URL (e.g., https://yoursite.com)"
                value={newBrandForm.website}
                onChange={(e) => setNewBrandForm({ ...newBrandForm, website: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
              />
              <input
                type="text"
                placeholder="Products Page URL (Optional)"
                value={newBrandForm.productsUrl}
                onChange={(e) => setNewBrandForm({ ...newBrandForm, productsUrl: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
              />
              <input
                type="text"
                placeholder="Sitemap XML URL (Optional)"
                value={newBrandForm.sitemapUrl}
                onChange={(e) => setNewBrandForm({ ...newBrandForm, sitemapUrl: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Pixel Name (Optional)"
                  value={newBrandForm.pixelName}
                  onChange={(e) => setNewBrandForm({ ...newBrandForm, pixelName: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
                />
                <input
                  type="text"
                  placeholder="Pixel ID (Optional)"
                  value={newBrandForm.pixelId}
                  onChange={(e) => setNewBrandForm({ ...newBrandForm, pixelId: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm font-mono text-white"
                />
              </div>
              <input
                type="text"
                placeholder="Industry / Niche"
                value={newBrandForm.industry}
                onChange={(e) => setNewBrandForm({ ...newBrandForm, industry: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowNewBrandModal(false)}
                className="px-4 py-2 rounded-xl bg-zinc-800 text-xs font-medium text-zinc-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!newBrandForm.name.trim()) {
                    showToast('Brand name is required.', 'error');
                    return;
                  }
                  const newBrand = {
                    id: `brand-${Date.now()}`,
                    name: newBrandForm.name.trim(),
                    website: newBrandForm.website.trim() || 'https://example.com',
                    productsUrl: newBrandForm.productsUrl.trim(),
                    ensemblesUrl: '',
                    sitemapUrl: newBrandForm.sitemapUrl.trim(),
                    pixelName: newBrandForm.pixelName.trim(),
                    pixelId: newBrandForm.pixelId.trim(),
                    pixelStatus: newBrandForm.pixelId.trim() ? 'Alive & Hot' : 'Not Connected',
                    industry: newBrandForm.industry.trim() || 'E-Commerce & Digital Brand',
                    tagline: `Signature offerings from ${newBrandForm.name.trim()}.`,
                    tone: 'Modern, confident, elevated, high-converting',
                    audience: 'Ideal customers discovering your flagship products and offers.',
                    primaryColor: newBrandForm.primaryColor,
                    accentColor: newBrandForm.accentColor,
                    products: [
                      {
                        id: `prod-init-${Date.now()}`,
                        name: `${newBrandForm.name.trim()} Flagship Offer`,
                        price: '$99.00',
                        category: 'Featured',
                        url: newBrandForm.productsUrl.trim() || newBrandForm.website.trim(),
                        description: 'Starter product ready for ad generation.',
                        offer: 'Launch Special',
                        imageBase64: null,
                        imageMime: null,
                      },
                    ],
                  };
                  setBrands((prev) => [...prev, newBrand]);
                  setActiveBrandId(newBrand.id);
                  setShowNewBrandModal(false);
                  setNewBrandForm({
                    name: '',
                    website: '',
                    productsUrl: '',
                    ensemblesUrl: '',
                    sitemapUrl: '',
                    pixelName: '',
                    pixelId: '',
                    industry: '',
                    primaryColor: '#D4AF37',
                    accentColor: '#8B1E3F',
                  });
                  showToast(`Workspace "${newBrand.name}" created!`);
                }}
                className="px-5 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs"
              >
                Create Brand Kit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL: NEW CAMPAIGN */}
      {/* ==================================================================== */}
      {showNewCampaignModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-[#141419] border border-zinc-800 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Launch New Ad Campaign</h3>
              <button
                onClick={() => setShowNewCampaignModal(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Campaign Name (e.g., LLA | Garnet Ensemble Scaling)"
                value={newCampForm.name}
                onChange={(e) => setNewCampForm({ ...newCampForm, name: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={newCampForm.platform}
                  onChange={(e) => setNewCampForm({ ...newCampForm, platform: e.target.value })}
                  className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
                >
                  {PLATFORMS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  placeholder="Daily Budget ($)"
                  value={newCampForm.dailyBudget}
                  onChange={(e) =>
                    setNewCampForm({ ...newCampForm, dailyBudget: Number(e.target.value) || 50 })
                  }
                  className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
                />
              </div>
              <select
                value={newCampForm.angle}
                onChange={(e) => setNewCampForm({ ...newCampForm, angle: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
              >
                {ANGLES.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowNewCampaignModal(false)}
                className="px-4 py-2 rounded-xl bg-zinc-800 text-xs font-medium text-zinc-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!newCampForm.name.trim()) {
                    showToast('Campaign name is required.', 'error');
                    return;
                  }
                  const created = {
                    id: `camp-${Date.now()}`,
                    brandId: activeBrand.id,
                    name: newCampForm.name.trim(),
                    platform: newCampForm.platform,
                    objective: newCampForm.objective,
                    status: 'Active',
                    dailyBudget: newCampForm.dailyBudget,
                    spend: 0,
                    roas: 3.5,
                    hookRate: 36.0,
                    ctr: 2.8,
                    conversions: 0,
                    angle: newCampForm.angle,
                  };
                  setCampaigns((prev) => [created, ...prev]);
                  setShowNewCampaignModal(false);
                  setNewCampForm({
                    name: '',
                    platform: 'Meta',
                    objective: 'Conversions (Purchase)',
                    dailyBudget: 75,
                    angle: 'Luxury Editorial',
                  });
                  showToast('Campaign launched!');
                }}
                className="px-5 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs"
              >
                Launch Campaign
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL: SCHEDULE POST */}
      {/* ==================================================================== */}
      {showNewPostModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-[#141419] border border-zinc-800 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Schedule Social Post</h3>
              <button
                onClick={() => setShowNewPostModal(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={newPostForm.platform}
                  onChange={(e) => setNewPostForm({ ...newPostForm, platform: e.target.value })}
                  className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
                >
                  {PLATFORMS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
                <input
                  type="date"
                  value={newPostForm.date}
                  onChange={(e) => setNewPostForm({ ...newPostForm, date: e.target.value })}
                  className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white"
                />
              </div>
              <textarea
                rows={4}
                placeholder="Write your caption & hashtags..."
                value={newPostForm.caption}
                onChange={(e) => setNewPostForm({ ...newPostForm, caption: e.target.value })}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-sm text-white resize-none"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowNewPostModal(false)}
                className="px-4 py-2 rounded-xl bg-zinc-800 text-xs font-medium text-zinc-300"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!newPostForm.caption.trim()) {
                    showToast('Caption is required.', 'error');
                    return;
                  }
                  const post = {
                    id: `sched-${Date.now()}`,
                    brandId: activeBrand.id,
                    platform: newPostForm.platform,
                    format: newPostForm.format,
                    date: newPostForm.date,
                    time: newPostForm.time,
                    status: 'Scheduled',
                    caption: newPostForm.caption.trim(),
                    imageUrl: null,
                  };
                  setSchedule((prev) => [post, ...prev]);
                  setShowNewPostModal(false);
                  setNewPostForm({
                    platform: 'Instagram',
                    format: 'Reels (9:16)',
                    date: '2026-12-15',
                    time: '18:00',
                    caption: '',
                  });
                  showToast('Post scheduled!');
                }}
                className="px-5 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs"
              >
                Schedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL: CONNECT LIVE META GRAPH API & CSV IMPORT */}
      {/* ==================================================================== */}
      {showMetaConnectModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-[#141419] border border-zinc-800 p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                  <Plug className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Connect Live Meta API</h3>
                  <p className="text-[11px] text-zinc-400">
                    Pull real stats for pixel{' '}
                    <span className="font-mono text-amber-300">
                      {activeBrand.pixelId || 'Not Set'}
                    </span>{' '}
                    & your Ad Account
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowMetaConnectModal(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-3 flex items-start gap-2.5 text-[11px] text-emerald-200 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>Private & Local Only:</strong> Your token is stored strictly in your own
                browser&apos;s <code className="text-emerald-300">localStorage</code> and sent
                directly from your browser to Meta&apos;s Graph API. It is never sent to any third
                party.
              </span>
            </div>

            {metaSyncError && (
              <div className="rounded-xl bg-rose-950/70 border border-rose-500/40 p-3 flex items-start gap-2 text-xs text-rose-200">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{metaSyncError}</span>
              </div>
            )}

            <div className="space-y-3.5">
              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1">
                  Meta Graph API Access Token <span className="text-rose-400">*</span>
                </label>
                <input
                  type="password"
                  placeholder="EAAGm0PX4ZCps..."
                  value={metaForm.accessToken}
                  onChange={(e) => setMetaForm({ ...metaForm, accessToken: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
                />
                <p className="text-[10px] text-zinc-500 mt-1">
                  Needs <span className="text-zinc-300">ads_read</span> and{' '}
                  <span className="text-zinc-300">read_insights</span> permissions (from Meta
                  Business Settings → System Users or Graph API Explorer).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">
                    Meta Ad Account ID (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="act_1234567890"
                    value={metaForm.adAccountId}
                    onChange={(e) => setMetaForm({ ...metaForm, adAccountId: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">
                    Date Window
                  </label>
                  <select
                    value={metaForm.datePreset}
                    onChange={(e) => setMetaForm({ ...metaForm, datePreset: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="today">Today</option>
                    <option value="last_7d">Last 7 Days</option>
                    <option value="last_30d">Last 30 Days</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              {liveDataMeta.isLive ? (
                <button
                  onClick={handleDisconnectMeta}
                  className="px-3.5 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900/60 border border-rose-500/30 text-xs font-semibold text-rose-300"
                >
                  Disconnect & Reset Demo
                </button>
              ) : (
                <span />
              )}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowMetaConnectModal(false)}
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-xs font-medium text-zinc-300"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleSyncMetaLive(metaForm)}
                  disabled={isSyncingMeta}
                  className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs flex items-center gap-1.5 disabled:opacity-60"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSyncingMeta ? 'animate-spin' : ''}`} />
                  {isSyncingMeta ? 'Syncing Live Data...' : 'Connect & Sync Now'}
                </button>
              </div>
            </div>

            {/* Alternative: 1-Click Meta Ads Manager CSV Upload */}
            <div className="pt-4 border-t border-zinc-800 space-y-2.5">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">Or Import Meta Ads Manager CSV</h4>
                  <p className="text-[11px] text-zinc-400">
                    Prefer not to use an API token? Upload a CSV export directly.
                  </p>
                </div>
                <input
                  ref={csvInputRef}
                  type="file"
                  accept=".csv"
                  onChange={handleCsvUpload}
                  className="hidden"
                />
                <button
                  onClick={() => csvInputRef.current?.click()}
                  className="px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-semibold text-amber-300 flex items-center gap-1.5"
                >
                  <Upload className="w-3.5 h-3.5" /> Upload CSV
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}