# Beyond the Screen — Manoj V Portfolio

> **Beyond the Screen** is a production-ready, unique, responsive, cinematic, and recruiter-friendly interactive personal portfolio built for **Manoj V**, a Full-Stack Developer, Problem Solver, and Computer Science & Engineering student at Sri Eshwar College of Engineering.

---

## 🌟 Key Features

- **Three-Act Narrative Structure**:
  - **Act One — The Beginning**: Opening sequence and hero arrival.
  - **Act Two — The Builder**: Technology universe, Better Tomorrow internship, 3 featured engineering projects, development methodology, achievements wall, logic engine (LeetCode & SkillRack stats), and certifications archive.
  - **Act Three — The Future**: Official résumé overview, contact transmission form, and end credits footer.
- **Dual Viewing Modes**:
  - **Cinematic Mode**: Visual experience featuring cursor-responsive lighting, subtle parallax, floating technical badges, and motion reveals.
  - **Recruiter Mode**: Executive summary layout providing instant access to Manoj's introduction, top skills, internship experience, 3 projects, achievements, résumé download, and contact details with minimal motion.
- **Dedicated Routes & Deep Case Studies**:
  - `/`: Main interactive portfolio.
  - `/projects/lunex`: Case study for **Lunex — Smart Hostel Laundry Management System** (IoT ESP32 + MERN).
  - `/projects/urban-prism`: Case study for **URBAN-PRISM — Smart City Operations Platform** (Best Implementation Award & Top 15 Nationwide in India Innovates 2026).
  - `/projects/safe-track`: Case study for **Safe-Track — Urban Safety Risk Prediction** (First Prize AIML Hackathon).
  - `/resume`: Dedicated résumé page featuring 60-second summary toggle, embedded preview, printable stylesheet, and direct PDF download.
  - `/api/contact`: API endpoint with server-side validation and interactive `mailto:` client fallback.
- **Accessibility & Performance**:
  - WCAG AA color contrast ratios, semantic HTML5 elements, visible focus indicators, and full keyboard navigation.
  - `prefers-reduced-motion` support.
  - Zero heavy 3D overhead; optimized CSS and Framer Motion hardware-accelerated animations.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS, Vanilla CSS Design System
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **SEO & Metadata**: JSON-LD Person & CreativeWork structured data, Open Graph, Sitemap XML, Robots.txt

---

## 📁 Centralized Data Architecture

All personal information, project case studies, skills, achievements, and coding profile metrics are stored in centralized, strongly-typed TypeScript files for simple updates:

- `src/data/portfolioData.ts`: Personal info, education, skills, internship, achievements, coding stats, and certifications.
- `src/data/projectsData.ts`: Detailed project case study metadata, architectural nodes, challenges, and technical decisions.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v18.17.0 or higher
- **npm**: v9.0.0 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/Manoj-V07/Portfolio.git

# Navigate to the project directory
cd Portfolio

# Install dependencies
npm install
```

### Environment Configuration

Copy `.env.example` to `.env.local` (Optional for SMTP email delivery):

```bash
cp .env.example .env.local
```

```env
# Optional SMTP configuration for /api/contact
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=manojmanojvv123@gmail.com
SMTP_PASS=your-app-password
CONTACT_RECEIVER_EMAIL=manojmanojvv123@gmail.com
```

*Note: If no SMTP credentials are provided, the contact form automatically defaults to an interactive `mailto:` fallback so messages are never lost.*

### Local Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

To run typechecks, linting, and build the optimized production bundle:

```bash
# Run TypeScript compilation check
npx tsc --noEmit

# Run ESLint
npm run lint

# Build production bundle
npm run build

# Start production server
npm start
```

---

## 👨‍💻 Portfolio Owner

- **Name**: Manoj V
- **Role**: Full-Stack Developer & Problem Solver
- **College**: Sri Eshwar College of Engineering (B.Tech CSE '28)
- **Email**: manojmanojvv123@gmail.com
- **Phone**: +91 89251 49206
- **GitHub**: [github.com/Manoj-V07](https://github.com/Manoj-V07)
- **LinkedIn**: [linkedin.com/in/manoj-v-646218333](https://www.linkedin.com/in/manoj-v-646218333)
- **LeetCode**: [leetcode.com/u/manojv07](https://leetcode.com/u/manojv07/)
- **SkillRack**: [SkillRack Profile](https://www.skillrack.com/faces/resume.xhtml?id=514982&key=fe6f50a41ea205101e816b4730ec590bba106891)
