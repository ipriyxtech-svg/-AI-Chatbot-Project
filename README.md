# AI Chatbot Project

एक AI-powered chatbot जो Google के Gemini AI का उपयोग करता है।

## 📋 Project Overview

यह एक full-stack chatbot application है जो:
- Google Gemini AI (gemini-1.5-flash-latest) का उपयोग करता है
- Real-time chat interface प्रदान करता है
- Express.js backend और vanilla JavaScript frontend का उपयोग करता है

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variables management
- **Google Generative AI** - AI integration

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling
- **Vanilla JavaScript** - Functionality

## 📁 Project Structure

```
chatbot-project/
├── backend/
│   ├── server.js          # Express server setup
│   └── routes.js          # API routes for chat
├── frontend/
│   ├── index.html         # Main HTML structure
│   ├── script.js          # Frontend logic
│   └── style.css          # Styling
├── .env                   # Environment variables (API key)
├── package.json           # Dependencies
└── README.md             # Project documentation
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js installed on your system
- Google Gemini API Key

### Steps

1. **Install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**
`.env` file में अपना Google Gemini API key add करें:
```
GEMINI_API_KEY=your_api_key_here
```

3. **Start the backend server:**
```bash
node backend/server.js
```
Server `http://localhost:3000` पर run होगा।

4. **Open the frontend:**
`frontend/index.html` file को browser में open करें।

## 💡 Features

- **Real-time Chat:** Instant messaging with AI
- **Loading States:** "Typing..." indicator while AI responds
- **Enter Key Support:** Enter key से message send करें
- **Error Handling:** Graceful error messages
- **Responsive Design:** Clean and modern UI
- **Auto-scroll:** Chat automatically scrolls to latest message

## 🔧 API Endpoints

### POST `/chat`
User message को AI को send करता है और response return करता है।

**Request:**
```json
{
  "message": "Hello, how are you?"
}
```

**Response:**
```json
{
  "reply": "AI response here..."
}
```

## 🎨 UI Features

- Dark theme chat interface
- User messages (green) - right aligned
- Bot messages (gray) - left aligned
- Compact chat container (350x500px)
- Rounded corners and modern styling

## 📝 How It Works

1. User types message in input field
2. Frontend sends POST request to `/chat` endpoint
3. Backend forwards message to Google Gemini API
4. AI processes and generates response
5. Backend sends response back to frontend
6. Frontend displays bot response in chat

## 🔒 Security Notes

- API key `.env` file में stored है (इसे `.gitignore` में add करें)
- CORS enabled है for development
- Production में proper authentication add करें

## 🐛 Troubleshooting

**Server not starting:**
- Check if port 3000 is already in use
- Verify all dependencies are installed

**API errors:**
- Verify GEMINI_API_KEY is correct in `.env`
- Check your API key has proper permissions
- Ensure internet connection is working

**Frontend connection issues:**
- Confirm backend server is running
- Check CORS settings
- Verify URL in `script.js` matches backend port

## 📄 License

This project is open source and available for educational purposes.

## 👤 Author

Created as a learning project for AI chatbot development.
