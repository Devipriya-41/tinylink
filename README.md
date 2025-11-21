# TinyLink - URL Shortener

A modern, full-stack URL shortening service built with Next.js, TypeScript, Drizzle ORM, and PostgreSQL.

## 🚀 Features

- ✨ Shorten long URLs with custom or auto-generated codes
- 📊 Real-time click tracking and analytics
- 🔍 Search and filter links
- 📱 Fully responsive design
- 🎨 Beautiful, modern UI with Tailwind CSS
- ⚡ Fast redirects with click counting
- 🔒 URL validation and duplicate prevention

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Neon PostgreSQL
- **ORM**: Drizzle ORM
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- A Neon PostgreSQL database (free tier available)
- Vercel account for deployment (optional)

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd tinylink
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://user:password@host/database?sslmode=require"

# App URL (for production, use your Vercel URL)
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

**To get your Neon PostgreSQL URL:**
1. Go to [neon.tech](https://neon.tech)
2. Create a free account
3. Create a new project
4. Copy the connection string from the dashboard
5. Add `?sslmode=require` to the end of the URL

### 4. Database Setup

Push the schema to your database:

```bash
npm run db:push
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your app.

## 📁 Project Structure

```
tinylink/
├── app/
│   ├── api/
│   │   ├── links/
│   │   │   ├── [code]/route.ts    # GET, DELETE specific link
│   │   │   └── route.ts           # GET all, POST new link
│   │   └── healthz/route.ts       # Health check
│   ├── code/[code]/page.tsx       # Stats page
│   ├── [code]/route.ts            # Redirect handler
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Dashboard
├── components/
│   ├── AddLinkForm.tsx            # Create link form
│   ├── LinkTable.tsx              # Links table with search
│   ├── Header.tsx                 # Navigation header
│   ├── Footer.tsx                 # Footer
│   └── StatsCard.tsx              # Statistics card
├── db/
│   ├── schema.ts                  # Database schema
│   └── index.ts                   # Database connection
├── lib/
│   └── utils.ts                   # Utility functions
└── types/
    └── index.ts                   # TypeScript types
```

## 🎯 API Endpoints

### Health Check
```
GET /healthz
Response: { ok: true, version: "1.0", timestamp: "..." }
```

### Create Link
```
POST /api/links
Body: { url: string, customCode?: string }
Response: { success: true, data: Link }
Error: 409 if code exists, 400 if invalid
```

### List All Links
```
GET /api/links
Response: { success: true, data: Link[] }
```

### Get Link Stats
```
GET /api/links/:code
Response: { success: true, data: Link }
Error: 404 if not found
```

### Delete Link
```
DELETE /api/links/:code
Response: { success: true, data: Link }
Error: 404 if not found
```

### Redirect
```
GET /:code
Response: 302 redirect to original URL
Error: 404 if not found
```

## 🚀 Deployment to Vercel

### 1. Push to GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Select your GitHub repository
4. Add environment variables:
   - `DATABASE_URL`: Your Neon PostgreSQL connection string
   - `NEXT_PUBLIC_APP_URL`: Your Vercel deployment URL (e.g., `https://your-app.vercel.app`)
5. Click "Deploy"

### 3. Post-Deployment

After deployment, update `NEXT_PUBLIC_APP_URL` in Vercel:
1. Go to your project settings
2. Navigate to "Environment Variables"
3. Update `NEXT_PUBLIC_APP_URL` with your actual Vercel URL
4. Redeploy

## 🧪 Testing

### Manual Testing Checklist

- [ ] Create a link with auto-generated code
- [ ] Create a link with custom code
- [ ] Try to create duplicate code (should fail with 409)
- [ ] Click on shortened link (should redirect)
- [ ] Verify click count increments
- [ ] View stats page for a link
- [ ] Search/filter links
- [ ] Delete a link
- [ ] Verify deleted link returns 404
- [ ] Check health endpoint
- [ ] Test on mobile device

### Automated Testing

The assignment uses automated testing. Ensure:
- All API endpoints return correct status codes
- Response format matches specification
- Custom codes follow `[A-Za-z0-9]{1,8}` pattern
- Redirects return 302 status
- Deleted links return 404

## 📝 Code Validation Rules

- **Custom codes**: 1-8 alphanumeric characters only
- **URLs**: Must be valid HTTP/HTTPS URLs
- **Uniqueness**: Custom codes are globally unique
- **Redirects**: HTTP 302 (temporary redirect)
- **Click tracking**: Increments on each redirect

## 🎨 UI Features

- **Responsive Design**: Works on all screen sizes
- **Loading States**: Shows loading indicators during operations
- **Error Handling**: Clear error messages for users
- **Success Feedback**: Confirmation messages
- **Empty States**: Helpful messages when no data
- **Copy to Clipboard**: Quick copy for shortened URLs
- **Search/Filter**: Find links by code or URL
- **Stats Cards**: Visual statistics display

## 🔍 Environment Variables Reference

Create `.env.example` file:

```env
# Required
DATABASE_URL="postgresql://user:password@host/database?sslmode=require"

# Required for production
NEXT_PUBLIC_APP_URL="https://your-app.vercel.app"
```

## 📚 Database Schema

```typescript
links {
  id: serial (primary key)
  code: varchar(8) (unique, not null)
  originalUrl: text (not null)
  clicks: integer (default 0)
  lastClicked: timestamp
  createdAt: timestamp (default now)
}
```

## 🐛 Troubleshooting

### Database Connection Issues
- Verify `DATABASE_URL` is correct
- Ensure `?sslmode=require` is appended
- Check Neon dashboard for connection status

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check Node.js version (18+)

### Redirect Not Working
- Verify the link exists in database
- Check console for errors
- Ensure `[code]/route.ts` is in correct location



## 👨‍💻 Author

Created for interview assignment - TinyLink URL Shortener

## 🙏 Acknowledgments

- Next.js  for the amazing framework
- Neon for serverless PostgreSQL
- Drizzle ORM for type-safe database access
- Vercel for hosting platform