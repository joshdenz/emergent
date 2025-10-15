# Aerial Vision - Drone Photography Business Website

A professional drone photography business website with a secure client portal for project management.

## Features

### Public Website
- **Homepage**: Stunning hero section with aerial imagery, services overview, and portfolio preview
- **Portfolio**: Filterable gallery of aerial photos and videos with lightbox preview
- **Services**: Detailed service offerings including pricing and features
- **Contact**: Contact form with service selection and date picker

### Client Portal
- **Secure Authentication**: JWT-based login system (admin creates client accounts)
- **Dashboard**: Project overview with status tracking
- **Project Detail Pages**:
  - Photo galleries with download capabilities
  - Video content
  - 3D Luma embed viewer
  - Notes/comments system
  - Downloadable deliverables

## Demo Credentials

### Admin Account
- Email: admin@aerialvision.com
- Password: admin123

### Client Accounts
- Email: john@example.com / Password: demo123
- Email: sarah@example.com / Password: demo123

## Tech Stack

**Frontend:** React 19, Tailwind CSS, Shadcn UI, Framer Motion
**Backend:** FastAPI, MongoDB, JWT, Bcrypt

## Key API Endpoints

- POST /api/auth/login - Login
- GET /api/projects - List projects
- GET /api/projects/{id}/media - Get project media
- POST /api/projects/{id}/notes - Add note
- POST /api/contact - Submit contact form

## Running

Services are managed by supervisor:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8001

Check status: sudo supervisorctl status
View logs: tail -f /var/log/supervisor/frontend.out.log
