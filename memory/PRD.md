# 8unit Technologies - Product Requirements Document

## Original Problem Statement
Build a brand-new professional website from scratch for 8unit Technologies, a founder-led modern technology company based in Pietermaritzburg, South Africa. The website must be clean, minimal, professional, and corporate using a modern blue and white tech color scheme.

## User Choices & Configuration
- **Contact Form**: Database storage + email notifications (Resend integration)
- **Color Scheme**: Tech Blue (#2563EB)
- **Additional Features**: Core sections only (no blog/FAQ)
- **Get Started Button**: Scrolls to Contact section

## Architecture
- **Frontend**: React with shadcn/UI components
- **Backend**: FastAPI (Python)
- **Database**: MongoDB
- **Email Service**: Resend API

## Core Requirements

### Navigation
- Fixed navbar with logo and navigation links
- CTA button: "Get Started" (scrolls to contact)
- Mobile-responsive hamburger menu

### Page Sections
1. **Hero Section**
   - Headline: "Innovative Software & Digital Solutions for Modern Businesses"
   - Subtext about 8unit's services
   - Two CTA buttons: "Get Started" and "Contact Us"
   - Trust indicators (100% satisfaction, custom solutions, 24/7 support)

2. **About Section**
   - Company description
   - Three value propositions: Mission-Driven, Innovation First, Reliable Partner

3. **Services Section**
   - Four service cards:
     - Custom Software Development
     - Website Development
     - Business Automation Systems
     - IT Consulting

4. **Founder Section**
   - Name: Suhail Bhamjee
   - Title: Founder & Lead Developer
   - Bio (no photo as requested)
   - Email link: 8unitechnology@gmail.com

5. **Contact Section**
   - Contact information display
   - Working contact form (name, email, message)
   - CTA: "Let's Build Something Great Together"

6. **Footer**
   - Company info and quick links
   - Location: Pietermaritzburg, South Africa
   - Email: 8unitechnology@gmail.com

## What's Been Implemented (Date: December 2025)

### Phase 1: Frontend with Mock Data ✓
- [x] All page sections created
- [x] Navigation with smooth scrolling
- [x] Responsive design (desktop & mobile)
- [x] Contact form UI with frontend validation
- [x] Mock data for services
- [x] Mock contact form submission
- [x] Toast notifications using Sonner
- [x] Tech Blue (#2563EB) color scheme applied
- [x] Professional animations and transitions

### Mock Data Location
`/app/frontend/src/mock.js` contains:
- `mockServices`: Array of 4 service objects
- `mockContactSubmission`: Function simulating form submission

## API Contracts (To Be Implemented)

### Contact Form Submission
**Endpoint**: `POST /api/contact`

**Request Body**:
```json
{
  "name": "string",
  "email": "string",
  "message": "string"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Contact submission received",
  "id": "uuid"
}
```

**Functionality**:
1. Store submission in MongoDB `contacts` collection
2. Send email notification to 8unitechnology@gmail.com via Resend API
3. Return success response

### Email Integration (Resend)
- API Key required: `RESEND_API_KEY`
- Sender email: `onboarding@resend.dev` (default for testing)
- Recipient: `8unitechnology@gmail.com`
- Email template will include submitter's name, email, and message

## Prioritized Backlog

### P0 - Backend Implementation (Next Phase)
- [ ] Set up MongoDB model for contact submissions
- [ ] Implement POST `/api/contact` endpoint
- [ ] Integrate Resend email service
- [ ] Store contact form data in database
- [ ] Send email notifications on form submission
- [ ] Update frontend to use real API (remove mock)
- [ ] Add error handling and validation
- [ ] Test full end-to-end flow

### P1 - Enhancements
- [ ] Add form submission rate limiting
- [ ] Email confirmation to form submitters
- [ ] Admin dashboard to view contact submissions
- [ ] Google Analytics integration
- [ ] SEO optimization (meta tags, structured data)

### P2 - Future Features
- [ ] Blog section for company updates
- [ ] Case studies / portfolio section (if client projects allow)
- [ ] Newsletter signup integration
- [ ] Live chat support widget

## Next Tasks
1. Collect Resend API key from user
2. Implement backend contact form API
3. Integrate Resend email service
4. Connect frontend to real backend API
5. Test complete contact form flow
6. Deploy to production

## Technical Notes
- All frontend URLs use `REACT_APP_BACKEND_URL` from `.env`
- Backend will bind to `0.0.0.0:8001` via supervisor
- All API routes must be prefixed with `/api` for routing
- Resend integration playbook already retrieved
