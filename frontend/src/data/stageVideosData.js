import { JSD_MODELS } from './decorationModels';

const findModel = (id) => JSD_MODELS.find((m) => m.id === id) || JSD_MODELS[0];

export const STAGE_DECOR_VIDEOS = [
  {
    id: 'stage-vid-1',
    title: 'Decor 1 — Royal Floral Stage Walkthrough',
    description: 'Live stage video showcase for Model JSD - 001 featuring ivory pleats, circular floral arch, and illuminated pillars.',
    src: '/videos/decorations/decor-1.mp4',
    model: findModel('jsd-001')
  },
  {
    id: 'stage-vid-2',
    title: 'Decor 2 — Elegant Stage Design Walkthrough',
    description: 'Live stage video showcase for Model JSD - 002 featuring golden lattice center panel and warm dual trellis lighting.',
    src: '/videos/decorations/decor-2.mp4',
    model: findModel('jsd-002')
  },
  {
    id: 'stage-vid-4',
    title: 'Decor 4 — Ivory Fairy-Light Arch Walkthrough',
    description: 'Live stage video showcase for Model JSD - 004 with warm fairy-lit curtains, floral arch, and golden carved sofa.',
    src: '/videos/decorations/decor-4.mp4',
    model: findModel('jsd-004')
  },
  {
    id: 'stage-vid-5',
    title: 'Decor 5 — Floral Heart & Golden Kalash Walkthrough',
    description: 'Live stage video showcase for Model JSD - 005 featuring vibrant floral heart centerpiece and ornamental kalash panels.',
    src: '/videos/decorations/decor-5.mp4',
    model: findModel('jsd-005')
  },
  {
    id: 'stage-vid-6',
    title: 'Decor 6 — Warm Champagne Curtain Walkthrough',
    description: 'Live stage video showcase for Model JSD - 006 with warm champagne fairy curtains, crimson valance, and royal sofa.',
    src: '/videos/decorations/decor-6.mp4',
    model: findModel('jsd-006')
  },
  {
    id: 'stage-vid-13',
    title: 'Decor 13 — Marigold & Crimson Heritage Walkthrough',
    description: 'Live stage video showcase for Model No. : 13 featuring yellow floral garlands, golden jaali columns, and floral arch.',
    src: '/videos/decorations/decor-13.mp4',
    model: findModel('jsd-013')
  }
];
