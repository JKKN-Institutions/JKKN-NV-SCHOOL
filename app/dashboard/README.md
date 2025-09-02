# School Admin Dashboard

A comprehensive admin dashboard for managing school website content, built with Next.js, TypeScript, and Tailwind CSS.

## Features

### 🔐 Authentication & Security
- Secure login with dummy credentials (admin@school.com / Admin@123)
- JWT-based authentication with HTTP-only cookies
- Role-based access control (Super Admin, Editor, Moderator)
- Session management and timeout

### 📝 Content Management
- **Posts**: Create, edit, publish blog posts with rich text editor
- **Events**: Schedule and manage school events with date/time, venue, capacity
- **News**: Publish school news with priority levels and featured options
- **Media Library**: Upload and manage images, videos, and documents

### 🎨 Rich Text Editing
- WYSIWYG editor with TipTap
- Support for headings, lists, links, images
- Markdown compatibility
- Image and link insertion

### 📱 Responsive Design
- Mobile-first design approach
- Responsive sidebar navigation
- Grid and list view options
- Preview functionality with device toggles

### 📊 Analytics Dashboard
- Content performance metrics
- Page views and visitor tracking
- Top performing content
- Visual charts with Recharts

### ⚙️ Settings & Administration
- Site configuration management
- User management with role assignment
- Notification preferences
- Security settings

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Headless UI
- **Icons**: Heroicons
- **Rich Text**: TipTap
- **Charts**: Recharts
- **File Upload**: React Dropzone
- **Authentication**: JWT with bcryptjs

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project root:
```bash
cd JKKN-NV-SCHOOL
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Access the dashboard:
- Main site: http://localhost:3000
- Admin login: http://localhost:3000/dashboard/login

### Default Login Credentials
- **Email**: admin@school.com
- **Password**: Admin@123

## Project Structure

```
app/dashboard/
├── components/           # Shared dashboard components
│   ├── Header.tsx       # Top navigation bar
│   ├── Sidebar.tsx      # Left sidebar navigation
│   └── PreviewModal.tsx # Content preview modal
├── posts/               # Posts management
│   ├── components/      # Post-specific components
│   ├── new/            # Create new post
│   └── page.tsx        # Posts listing
├── events/             # Events management
│   ├── components/     # Event-specific components
│   ├── new/           # Create new event
│   └── page.tsx       # Events listing
├── news/              # News management
│   ├── components/    # News-specific components
│   ├── new/          # Create new news
│   └── page.tsx      # News listing
├── media/             # Media library
│   └── page.tsx       # Media management
├── analytics/         # Analytics dashboard
│   └── page.tsx       # Analytics overview
├── settings/          # Settings & admin management
│   └── page.tsx       # Settings panel
├── login/             # Authentication
│   └── page.tsx       # Login form
├── layout.tsx         # Dashboard layout wrapper
└── page.tsx          # Dashboard home
```

## API Routes

```
app/api/
├── auth/
│   ├── login/route.ts    # User authentication
│   └── logout/route.ts   # User logout
└── posts/
    ├── route.ts          # Posts CRUD operations
    └── [id]/route.ts     # Individual post operations
```

## Features Overview

### Dashboard Home
- Overview statistics cards
- Recent activity feed
- Content status breakdown
- Quick action buttons

### Posts Management
- Rich text editor with formatting options
- SEO settings (title, description)
- Featured image upload
- Tag management
- Draft/publish/schedule options
- Bulk operations

### Events Management
- Date and time scheduling
- Venue and organizer information
- Capacity management
- RSVP link integration
- Tag categorization

### News Management
- Priority levels (High, Medium, Low)
- Featured news highlighting
- Rich content editing
- Tag organization

### Media Library
- Drag-and-drop file upload
- Image, video, and document support
- Grid and list view modes
- File search and filtering
- Usage tracking

### Analytics
- Page view trends
- Content performance metrics
- Visitor statistics
- Visual charts and graphs

### Settings
- Site information management
- Contact details configuration
- Social media links
- Notification preferences
- Security settings
- User management

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- HTTP-only secure cookies
- Role-based access control
- Session timeout management
- Rate limiting protection

## Responsive Design

The dashboard is fully responsive and works on:
- Desktop computers (1024px+)
- Tablets (768px - 1023px)
- Mobile phones (320px - 767px)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Follow the existing code structure
2. Use TypeScript for type safety
3. Follow Tailwind CSS conventions
4. Add proper error handling
5. Include loading states
6. Test on multiple devices

## License

This project is part of the JKKN School website system.
