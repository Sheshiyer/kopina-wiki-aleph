# KOPINA Campaign Knowledge Base → Astro Wiki Transformation Plan

**Generated:** January 20, 2026  
**Source Files:** 16 markdown documents (affiliate-program.md through press-release.md)  
**Target Output:** Glassmorphism-styled Astro wiki with iOS26 design system  
**Execution Mode:** Plan + Prompt Scaffolding ONLY (no code generation)

---

## Executive Summary

Transform the complete KOPINA crowdfunding campaign knowledge base (16 strategic documents totaling ~50,000 words) into a navigable, beautiful wiki powered by Astro. The wiki will serve as both internal reference and potential public documentation for the campaign methodology.

**Key Objectives:**
1. Preserve all strategic content with zero information loss
2. Create intuitive navigation hierarchy mirroring campaign workflow
3. Apply premium glassmorphism design matching KOPINA's brand aesthetic (indigo/copper/cream)
4. Enable dark/light mode for accessibility
5. Generate static site deployable to any hosting platform

---

## Phase 1: Content Analysis & Structure Design

### 1.1 Source Document Inventory

**Total Files:** 16 markdown documents  
**Total Word Count:** ~50,000 words  
**Content Types:**
- Strategic frameworks (Buyer Persona, Competitor Intelligence, Product Positioning)
- Campaign assets (Copy, Ads, Email Sequences, Video Scripts)
- Brand elements (Packaging, Unboxing Journey, Social Content)
- Outreach materials (Influencer, Affiliate, Press Release)

### 1.2 Proposed Navigation Hierarchy

```
KOPINA Campaign Wiki
│
├── 📋 Foundation Phase
│   ├── Buyer Persona Dossier
│   ├── Competitor Intelligence
│   └── Product Description (Detailed)
│
├── 🎯 Positioning & Strategy
│   ├── Product Positioning Summary
│   ├── Messaging Direction Summary (MDS) [NEW - to be generated]
│   └── Voice & Tone Guidelines [NEW - to be generated]
│
├── 📝 Campaign Content
│   ├── Campaign Page Copy
│   ├── Campaign Video Script
│   └── Social Content Engine (30-Day Calendar)
│
├── 📧 Email Marketing
│   ├── Pre-Launch Email Sequence
│   ├── Welcome Email Sequence
│   └── Launch Email Sequence
│
├── 🎨 Creative & Experience
│   ├── Pre-Launch Ads (39 Variants)
│   ├── Packaging Experience Designer
│   └── Unboxing Journey Guide
│
├── 🤝 Partnership & Outreach
│   ├── Influencer Outreach Pro
│   ├── Affiliate Program Designer
│   └── Press Release Copy
│
└── 📚 Reference Materials
    ├── Campaign Timeline Overview
    ├── Budget Allocation Summary
    └── Success Metrics Dashboard
```

### 1.3 Content Categorization Logic

**Category Assignment Rules:**

| Document | Category | Order | Icon | Rationale |
|----------|----------|-------|------|-----------|
| buyer-persona.md | Foundation Phase | 1 | 👤 | First step: understand audience |
| competitor-intelligence.md | Foundation Phase | 2 | 🔍 | Second step: market context |
| detailed-product-description.md | Foundation Phase | 3 | 📦 | Third step: product clarity |
| product-positioning.md | Positioning & Strategy | 1 | 🎯 | CBBE framework application |
| campaign-page-copy.md | Campaign Content | 1 | 📝 | Primary conversion asset |
| campaign-video-script.md | Campaign Content | 2 | 🎬 | Visual storytelling |
| social-content-engine.md | Campaign Content | 3 | 📱 | 30-day content calendar |
| pre-launch-email-sequence.md | Email Marketing | 1 | 📧 | VIP warmup sequence |
| welcome-email-sequence.md | Email Marketing | 2 | 👋 | Post-backing onboarding |
| launch-email-sequence.md | Email Marketing | 3 | 🚀 | Momentum updates |
| pre-launch-ads.md | Creative & Experience | 1 | 🎨 | 39 ad variants |
| packaging-experience.md | Creative & Experience | 2 | 📦 | Premium box design |
| unboxing-journey.md | Creative & Experience | 3 | ✨ | QR landing page |
| influencer-outreach.md | Partnership & Outreach | 1 | 🤝 | Personalized DM scripts |
| affiliate-program.md | Partnership & Outreach | 2 | 💰 | Commission structure |
| press-release.md | Partnership & Outreach | 3 | 📰 | Media announcement |

---

## Phase 2: Frontmatter Generation Strategy

### 2.1 Frontmatter Schema

Each document will receive YAML frontmatter following this structure:

```yaml
---
title: [Extracted from first # heading or filename]
description: [First paragraph or executive summary, max 200 chars]
category: [Assigned from categorization logic]
order: [Numeric position within category]
icon: [Emoji representing document type]
tags: [Relevant keywords for search/filtering]
generated: [Original generation date from document]
word_count: [Approximate word count]
read_time: [Estimated reading minutes at 250 WPM]
related_docs: [Array of related document slugs]
---
```

### 2.2 Example Frontmatter Transformations

**Before (buyer-persona.md):**
```markdown
# Buyer Persona Dossier: KOPINA
## PHAS-IONâ„¢ Traditional Consciousness-Embedded Underwear

**Generated:** January 18, 2026  
**Protocol:** 10-Step Deep Simulation  
**Product Context:** Human Design Generator wearable for sacral intuition amplification

---

## 1. Executive Summary

**Meet: Generator Gabrielle**
...
```

**After (with frontmatter):**
```yaml
---
title: "Buyer Persona Dossier"
description: "Deep-psychology buyer persona for KOPINA: Generator Gabrielle—spiritual entrepreneur struggling with sacral override and decision fatigue."
category: "Foundation Phase"
order: 1
icon: "👤"
tags: ["buyer-persona", "generator-gabrielle", "target-audience", "pain-points", "emotional-drivers"]
generated: "2026-01-18"
word_count: 4200
read_time: 17
related_docs: ["competitor-intelligence", "product-positioning", "campaign-page-copy"]
---

# Buyer Persona Dossier: KOPINA
## PHAS-IONâ„¢ Traditional Consciousness-Embedded Underwear

**Generated:** January 18, 2026  
...
```

### 2.3 Automated Metadata Extraction Rules

**Title Extraction:**
1. Use first `# ` heading if present
2. Remove subtitle lines (lines starting with `##` immediately after `#`)
3. Clean formatting (remove bold, trademark symbols, product names if redundant)

**Description Extraction:**
1. Look for "Executive Summary" section first
2. If not present, use first paragraph after title/metadata block
3. Truncate to 200 characters, break at last complete sentence
4. Remove markdown formatting

**Tag Generation:**
1. Extract key terms from title and description
2. Include document type keywords (e.g., "email-sequence", "ad-variants")
3. Include strategic concepts (e.g., "positioning", "mechanism", "scarcity")
4. Max 5-7 tags per document

**Related Documents Logic:**
- Foundation Phase docs → Link to Positioning & Strategy
- Campaign Content docs → Link to Email Marketing, Creative
- Email sequences → Link to each other, Campaign Content
- Partnership docs → Link to Campaign Content, Foundation

---

## Phase 3: Design System Customization

### 3.1 Brand-Specific Color Overrides

**KOPINA Brand Colors** (from campaign documents):
- **Primary:** Deep Indigo `#1A1A2E` (backgrounds, headers)
- **Accent:** Copper `#B87333` (links, highlights, CTAs)
- **Secondary:** Cream `#F5F5DC` (light mode text, overlays)
- **Neutral Dark:** Navy `#0A0A14` (dark mode backgrounds)
- **Neutral Light:** Off-White `#FAFAFA` (light mode backgrounds)

**Modified CSS Variables:**

```css
:root {
  /* KOPINA Brand Colors - Light Theme */
  --color-bg-primary: #FAFAFA;
  --color-bg-secondary: #FFFFFF;
  --color-bg-tertiary: rgba(26, 26, 46, 0.03);
  
  --color-text-primary: #1A1A2E;
  --color-text-secondary: #4A4A5E;
  --color-text-tertiary: #86868b;
  
  --color-accent: #B87333; /* Copper */
  --color-accent-hover: #A86323;
  
  --color-border: rgba(26, 26, 46, 0.08);
  --color-divider: rgba(26, 26, 46, 0.05);
}

[data-theme="dark"] {
  /* KOPINA Brand Colors - Dark Theme */
  --color-bg-primary: #0A0A14;
  --color-bg-secondary: #1A1A2E;
  --color-bg-tertiary: rgba(245, 245, 220, 0.05);
  
  --color-text-primary: #F5F5DC; /* Cream */
  --color-text-secondary: #C5C5BC;
  --color-text-tertiary: #86868b;
  
  --color-accent: #B87333; /* Copper */
  --color-accent-hover: #D89353;
  
  --color-border: rgba(245, 245, 220, 0.1);
  --color-divider: rgba(245, 245, 220, 0.06);
}
```

### 3.2 Typography Preferences

**Headings:** SF Pro Display (system fallback) with tight letter-spacing  
**Body:** SF Pro Text with relaxed line-height (1.75) for readability  
**Code:** SF Mono for JSON metadata blocks  

**Custom Heading Styles:**
- H1: 2.25rem (36px), weight 600, copper accent underline on hover
- H2: 1.875rem (30px), weight 600, indigo color
- H3: 1.5rem (24px), weight 500, slightly reduced opacity
- H4: 1.25rem (20px), weight 500, used for subsections

### 3.3 Component Customizations

**GlassCard Modifications:**
- Add subtle copper glow on hover (`box-shadow: 0 0 20px rgba(184, 115, 51, 0.15)`)
- Increase blur to 24px for premium feel
- Add copper border accent on active/selected state

**Navigation Sidebar:**
- Category headers in copper when expanded
- Icon + emoji combination for visual hierarchy
- Sticky positioning with blur effect on scroll
- Collapse/expand animations (300ms ease-out)

**Search Modal:**
- Command-K trigger with copper accent
- Fuzzy search across titles, descriptions, tags
- Recent searches stored in localStorage
- Glass overlay with stronger backdrop blur (30px)

**Code Blocks:**
- Copy button with copper accent on hover
- Syntax highlighting with KOPINA color palette
- Line numbers in muted cream/indigo
- Inline code with subtle copper background tint

---

## Phase 4: Content Processing Pipeline

### 4.1 Markdown Transformation Steps

**Step 1: Parse Source Files**
```bash
# For each .md file in /mnt/project/
# Extract:
# - Title (first # heading)
# - First paragraph (for description)
# - All headings (for TOC generation)
# - JSON metadata blocks (for validation)
# - Word count (wc -w)
```

**Step 2: Generate Frontmatter**
```bash
# Apply categorization logic
# Calculate read time (word_count / 250)
# Extract tags from content
# Identify related docs based on cross-references
# Output YAML block
```

**Step 3: Preserve Original Content**
```bash
# Keep all original markdown intact below frontmatter
# Ensure JSON blocks render in code fences
# Preserve tables, lists, formatting
# No content modification except frontmatter addition
```

**Step 4: Copy to Astro Content Collection**
```bash
# Copy to src/content/docs/[category]/[slug].md
# Use kebab-case for filenames
# Preserve folder structure
# Generate index.md for each category
```

### 4.2 Validation Checks

**Pre-Processing Validation:**
- [ ] All 16 source files present in /mnt/project/
- [ ] No duplicate filenames
- [ ] All files have UTF-8 encoding
- [ ] No broken internal links

**Post-Processing Validation:**
- [ ] All 16 files copied to Astro content collection
- [ ] Frontmatter YAML parses without errors
- [ ] All category folders created
- [ ] Index files generated for categories
- [ ] No content truncation or loss

**Build Validation:**
- [ ] `bun run build` completes without errors
- [ ] All pages render in dev mode
- [ ] Navigation hierarchy displays correctly
- [ ] Search indexes all documents
- [ ] Dark/light mode toggle functions

---

## Phase 5: Feature Implementation Roadmap

### 5.1 Core Features (Must-Have)

**1. Hierarchical Navigation**
- Sidebar with collapsible categories
- Visual hierarchy (icons, indentation, copper accents)
- Active page highlighting
- Smooth expand/collapse animations

**2. Table of Contents**
- Right sidebar on desktop
- Floating button on mobile
- Scroll spy with active section highlighting
- Smooth scroll to anchor

**3. Search Functionality**
- Command-K modal trigger
- Fuzzy search across titles/descriptions/content
- Keyboard navigation (arrow keys, enter, escape)
- Search result highlighting

**4. Theme Toggle**
- Dark/light mode switcher
- Smooth transition animations
- Persist preference to localStorage
- Respect system prefers-color-scheme

**5. Responsive Design**
- Mobile: hamburger menu, floating TOC
- Tablet: collapsible sidebar
- Desktop: dual sidebar layout
- Touch-friendly tap targets

### 5.2 Enhanced Features (Nice-to-Have)

**1. Reading Progress Bar**
- Top-of-page copper progress indicator
- Updates on scroll
- Smooth animation

**2. Copy-to-Clipboard**
- Copy buttons on all code blocks
- Success toast notification with copper accent
- Keyboard shortcut support

**3. Print Stylesheet**
- Clean print layout
- Remove navigation/theme toggle
- Preserve content formatting

**4. Analytics Integration**
- Page view tracking
- Search query logging
- Navigation pattern analysis
- Time-on-page metrics

**5. Export Functionality**
- PDF export for individual pages
- Markdown download option
- Full site archive download

### 5.3 Future Enhancements (Roadmap)

**1. Interactive Elements**
- Expandable JSON blocks with syntax highlighting
- Interactive timeline for campaign phases
- Filterable tag system
- Cross-document linking suggestions

**2. Version Control**
- Git integration for content updates
- Change history per document
- Diff viewer for revisions

**3. Comments/Annotations**
- Inline commenting system
- Team collaboration features
- Feedback collection

---

## Phase 6: Deployment Strategy

### 6.1 Static Site Generation

**Build Output:**
```bash
cd kopina-wiki
bun run build
# Generates static HTML/CSS/JS in dist/
```

**Output Structure:**
```
dist/
├── index.html (landing page)
├── docs/
│   ├── foundation-phase/
│   │   ├── buyer-persona-dossier/
│   │   │   └── index.html
│   │   ├── competitor-intelligence/
│   │   └── product-description/
│   ├── positioning-strategy/
│   ├── campaign-content/
│   ├── email-marketing/
│   ├── creative-experience/
│   └── partnership-outreach/
├── assets/ (CSS, JS, fonts)
└── search-index.json
```

### 6.2 Hosting Options

**Option 1: Cloudflare Pages** (Recommended)
- Free SSL, CDN, analytics
- Deploy from Git repo or manual upload
- Automatic builds on commit

**Option 2: Netlify**
- Similar features to Cloudflare
- Built-in form handling
- Serverless functions support

**Option 3: Vercel**
- Optimized for Astro
- Edge network deployment
- Preview deployments for PRs

**Option 4: GitHub Pages**
- Free for public repos
- Direct Git integration
- Custom domain support

### 6.3 Domain Setup

**Recommended Domain Structure:**
- Primary: `wiki.phasion.com` or `docs.kopina.com`
- Development: `dev-wiki.phasion.com`
- Staging: `staging-wiki.phasion.com`

---

## Phase 7: Success Metrics & KPIs

### 7.1 Technical Performance

**Lighthouse Targets:**
- Performance: 95+ (static site, optimized assets)
- Accessibility: 100 (WCAG AA compliance)
- Best Practices: 100 (security, modern standards)
- SEO: 95+ (semantic HTML, meta tags)

**Core Web Vitals:**
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1

### 7.2 User Experience Metrics

**Engagement:**
- Avg. session duration: 5-10 minutes (deep reading)
- Pages per session: 3-5 (cross-document navigation)
- Bounce rate: < 40% (engaging content)
- Search usage: 30-40% of sessions

**Navigation Efficiency:**
- Time to find specific document: < 30 seconds
- Navigation depth: Average 2-3 clicks to target
- Mobile usability score: 95+

### 7.3 Content Accessibility

**Readability:**
- Flesch Reading Ease: 60+ (standard)
- Flesch-Kincaid Grade: 10-12 (accessible)
- Avg. paragraph length: 3-4 sentences
- Line length: 60-80 characters (optimal)

---

## Phase 8: Maintenance & Updates

### 8.1 Content Update Workflow

**Adding New Documents:**
1. Create markdown file with frontmatter
2. Place in appropriate category folder
3. Update navigation config if needed
4. Rebuild and deploy

**Editing Existing Documents:**
1. Modify markdown file
2. Update frontmatter if metadata changed
3. Rebuild (Astro hot-reloads in dev)
4. Deploy updates

**Structural Changes:**
1. Update category definitions in config
2. Reorganize files if needed
3. Update related_docs references
4. Rebuild navigation

### 8.2 Version Control Strategy

**Git Workflow:**
```bash
# Feature branches for new content
git checkout -b content/new-campaign-phase

# Commit with descriptive messages
git commit -m "Add Phase 2 campaign metrics document"

# Pull request for review
git push origin content/new-campaign-phase
```

**Branching Strategy:**
- `main` - Production-ready code
- `develop` - Integration branch
- `content/*` - Content updates
- `feature/*` - New functionality
- `fix/*` - Bug fixes

---

## Phase 9: Risk Assessment & Mitigation

### 9.1 Technical Risks

**Risk: Content Loss During Processing**
- **Mitigation:** Backup all source files before transformation
- **Recovery:** Keep original /mnt/project/ files untouched
- **Validation:** Compare word counts pre/post processing

**Risk: Build Failures Due to Invalid Markdown**
- **Mitigation:** Validate YAML frontmatter before build
- **Recovery:** Astro error messages point to problematic files
- **Prevention:** Use schema validation in content config

**Risk: Performance Degradation with Large Documents**
- **Mitigation:** Code-split large pages, lazy-load non-critical assets
- **Recovery:** Implement pagination for very long documents
- **Monitoring:** Track page load times in analytics

### 9.2 Content Risks

**Risk: Information Exposure**
- **Mitigation:** Review all documents for sensitive data before deployment
- **Recovery:** Implement authentication if needed
- **Prevention:** Add `.env` file for configuration

**Risk: Outdated Information**
- **Mitigation:** Add "Last Updated" timestamp to each page
- **Recovery:** Version control allows rollback to previous versions
- **Prevention:** Regular content audits (quarterly)

### 9.3 User Experience Risks

**Risk: Poor Mobile Experience**
- **Mitigation:** Mobile-first design approach, responsive testing
- **Recovery:** Device-specific CSS overrides
- **Prevention:** Test on actual devices, not just emulators

**Risk: Search Not Finding Relevant Content**
- **Mitigation:** Implement comprehensive tagging system
- **Recovery:** Tune search algorithm weights
- **Prevention:** User testing of search functionality

---

## Phase 10: Timeline & Resource Allocation

### 10.1 Estimated Timeline

**Phase 1-2: Planning & Structure Design** (1 day)
- Document analysis: 2 hours
- Navigation hierarchy design: 3 hours
- Frontmatter schema definition: 2 hours

**Phase 3-4: Design & Processing** (2 days)
- Color customization: 3 hours
- Component modifications: 5 hours
- Content processing pipeline: 8 hours

**Phase 5: Feature Implementation** (3 days)
- Core features: 12 hours
- Enhanced features: 8 hours
- Testing & bug fixes: 4 hours

**Phase 6: Deployment** (1 day)
- Build optimization: 2 hours
- Hosting setup: 3 hours
- Domain configuration: 2 hours

**Total Estimated Time:** 7 days (assuming single developer, part-time work)

### 10.2 Resource Requirements

**Development Tools:**
- Bun runtime (JavaScript/TypeScript)
- Astro CLI
- Code editor (VS Code recommended)
- Git for version control

**Design Assets:**
- System fonts (SF Pro family)
- Color palette (KOPINA brand colors)
- Icon set (emojis + custom SVGs if needed)

**Hosting:**
- Static site hosting (Cloudflare/Netlify/Vercel)
- Domain name (optional)
- SSL certificate (included with hosting)

---

## Conclusion

This plan provides a comprehensive roadmap for transforming the KOPINA campaign knowledge base into a production-ready Astro wiki. The glassmorphism design system creates a premium visual experience aligned with KOPINA's brand identity, while the structured navigation and search functionality ensure easy access to all strategic documents.

**Next Steps:**
1. Review and approve this plan
2. Execute Phase 1-2 (structure and frontmatter generation)
3. Initialize Astro project with customizations
4. Process all 16 markdown files
5. Test locally, iterate on design
6. Deploy to production hosting

**Deliverables:**
- ✅ Complete project plan (this document)
- ⏳ Prompt scaffolding document (next file)
- ⏳ Astro wiki codebase (execution phase)
- ⏳ Deployed live site

---

**Document Version:** 1.0  
**Author:** Claude (Anthropic)  
**Last Updated:** January 20, 2026