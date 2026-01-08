# 🧠 AI-Powered Knowledge Hub

A full-stack knowledge management application with AI-powered article summarization using **Gemini Pro**. Built with Node.js, Express, MongoDB, React (Vite), and Docker.

## ✨ Features

- 🔐 **JWT Authentication** with role-based access control (Admin/User)
- 📝 **Article Management** - Create, read, update, delete articles
- 🤖 **AI Summarization** - Powered by Google Gemini Pro
- 🏷️ **Tagging System** - Organize articles with tags
- 🔍 **Search & Filter** - Find articles quickly
- 🎨 **Modern UI** - Glassmorphism design with vanilla CSS
- 🐳 **Dockerized** - Easy deployment with Docker Compose

## 🛠️ Tech Stack

### Backend
- Node.js + Express
- MongoDB with Mongoose
- JWT for authentication
- Google Gemini Pro API
- Helmet, CORS, Morgan

### Frontend
- React 18 with Vite
- React Router v6
- Axios for API calls
- Lucide React icons
- React Markdown
- **Vanilla CSS** (no Tailwind)

### DevOps
- Docker & Docker Compose
- Nginx for frontend serving

## 📦 Installation

### Prerequisites
- Node.js 18+
- MongoDB (or use Docker)
- Gemini API Key ([Get one here](https://makersuite.google.com/app/apikey))

### Local Development

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd knowledge-hub
```

2. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY
npm run dev
```

3. **Frontend Setup**
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

4. **Access the app**
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

### Docker Deployment

1. **Setup environment variables**
```bash
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY
```

2. **Build and run**
```bash
docker-compose up --build
```

3. **Access the app**
- Frontend: http://localhost
- Backend: http://localhost:5000

## 🔑 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/knowledge-hub
JWT_SECRET=yoursecretkey
GEMINI_API_KEY=your_gemini_api_key_here
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/users` - Get all users (Admin only)

### Articles
- `GET /api/articles` - Get all articles
- `GET /api/articles/:id` - Get single article
- `POST /api/articles` - Create article (Protected)
- `PUT /api/articles/:id` - Update article (Owner/Admin)
- `DELETE /api/articles/:id` - Delete article (Admin only)
- `POST /api/articles/:id/summarize` - Generate AI summary (Protected)

## 👥 User Roles

### User (default)
- Create articles
- Edit own articles
- View all articles
- Generate AI summaries

### Admin
- All user permissions
- Delete any article
- View all users

## 🤖 LLM Integration

The app uses **Google Gemini Pro** for article summarization. The LLM service is abstracted in `backend/services/llmService.js` for easy swapping.

**Mock Mode**: If `GEMINI_API_KEY` is not provided, the service returns a mock summary for testing.

## 🎨 Design Features

- **Glassmorphism** cards with backdrop blur
- **Dark theme** with CSS variables
- **Smooth animations** and hover effects
- **Responsive design** for all screen sizes
- **Google Fonts** (Inter)
- **Markdown support** for article content

## 📁 Project Structure

```
knowledge-hub/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Auth middleware
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── services/        # LLM service
│   ├── server.js        # Entry point
│   ├── Dockerfile
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── context/     # Auth context
│   │   ├── pages/       # Page components
│   │   ├── services/    # API service
│   │   ├── styles/      # CSS files
│   │   └── App.jsx
│   ├── Dockerfile
│   ├── nginx.conf
│   └── .env.example
├── docker-compose.yml
└── README.md
```

## 🚀 Usage

1. **Register** as a user or admin
2. **Login** to access the dashboard
3. **Create articles** with markdown support
4. **Add tags** for organization
5. **Generate AI summaries** with one click
6. **Search** articles by title or tags
7. **Edit/Delete** based on permissions

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected routes with middleware
- Role-based access control
- Helmet for HTTP headers
- CORS configuration

## 🧪 Testing

### Manual Testing
1. Register as both `user` and `admin`
2. Test article CRUD operations
3. Verify RBAC (admin can delete, user cannot)
4. Test AI summarization
5. Test search functionality

### API Testing
Use Postman/Insomnia with the provided endpoints.

## 📝 License

MIT

## 👨‍💻 Author

Built as a coding challenge demonstrating full-stack skills with AI integration.

---

**Note**: This is a demo application. For production use, add:
- Rate limiting on LLM endpoint
- Input validation & sanitization
- Comprehensive error handling
- Unit & integration tests
- CI/CD pipeline
- Environment-specific configs
