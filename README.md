# Persona-Based AI Chatbot

Chat with three Scaler personalities — **Kshitij Mishra**, **Anshuman Singh**, and **Abhimanyu Saxena**.

## 🚀 Live Demo
[Coming Soon - Deploy to Vercel]

## 📸 Screenshots

### Desktop View - All Three Personas

#### Kshitij Mishra - OOP Expert
![Kshitij Persona](./screenshots/desktop-kshitij.png)
*Calm, methodical teaching style with Java examples and SOLID principles*

#### Anshuman Singh - DSA & System Design
![Anshuman Persona](./screenshots/desktop-anshuman.png)
*Direct, rigorous approach with first-principles thinking and competitive programming mindset*

#### Abhimanyu Saxena - Career & Leadership
![Abhimanyu Persona](./screenshots/desktop-abhimanyu.png)
*Warm, mission-driven guidance with real-world stories and empowering advice*

---

## ✨ Features

- **Three Distinct Personas**: Each with unique teaching styles, expertise, and communication patterns
- **Persona Switching**: Seamlessly switch between personas with conversation reset
- **Suggestion Chips**: Quick-start questions tailored to each persona
- **Typing Indicator**: Visual feedback during API calls
- **Mobile Responsive**: Works perfectly on all screen sizes
- **Error Handling**: Graceful error messages if API calls fail

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **API**: Google Gemini 2.0 Flash
- **Styling**: Plain CSS (no UI libraries)
- **Deployment**: Vercel

## 📋 Setup Instructions

### Prerequisites
- Node.js 18+ installed
- A Google Gemini API key ([Get one here](https://aistudio.google.com/app/apikey))

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Open `.env` and add your Gemini API key:
   ```
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` folder.

## 🚀 Deployment on Vercel

1. Push your code to GitHub (ensure `.env` is gitignored)
2. Go to [vercel.com](https://vercel.com) and import your repository
3. In Vercel dashboard → Settings → Environment Variables
4. Add `VITE_GEMINI_API_KEY` with your API key
5. Deploy!

## 📁 Project Structure

```
app/
├── src/
│   ├── api/
│   │   └── gemini.js          # Gemini API integration
│   ├── components/
│   │   ├── PersonaSwitcher.jsx
│   │   ├── ChatWindow.jsx
│   │   ├── MessageBubble.jsx
│   │   ├── SuggestionChips.jsx
│   │   ├── InputBar.jsx
│   │   └── TypingIndicator.jsx
│   ├── personas.js            # All three system prompts
│   ├── App.jsx                # Main app component
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env                       # Your API key (gitignored)
├── .env.example               # Template for environment variables
├── prompts.md                 # Annotated system prompts
├── reflection.md              # Project reflection
└── README.md
```

## 🎯 Assignment Requirements Met

✅ Three distinct personas with unique system prompts  
✅ Persona switcher with conversation reset  
✅ Few-shot examples embedded in system prompts  
✅ Chain-of-Thought instructions  
✅ Output format instructions  
✅ Constraints defined  
✅ Suggestion chips per persona  
✅ Typing indicator  
✅ Mobile responsive  
✅ API key in environment variable  
✅ Error handling  
✅ Clean UI with persona-specific colors  
✅ `.env.example` committed  
✅ Documentation (README, prompts.md, reflection.md)

## 📝 Documentation

- **[prompts.md](./prompts.md)** - All three system prompts with inline annotations explaining design decisions
- **[reflection.md](./reflection.md)** - 300-500 word reflection on what worked, GIGO principle learnings, and improvements

## 🎨 Design Decisions

### Persona Colors
- **Kshitij Mishra**: Indigo (#4F46E5) - Calm, structured, methodical
- **Anshuman Singh**: Sky Blue (#0EA5E9) - Sharp, analytical, competitive
- **Abhimanyu Saxena**: Emerald (#10B981) - Warm, mission-driven, empowering

### API Choice
Originally designed for Anthropic Claude, adapted to use Google Gemini 2.0 Flash for:
- Fast response times
- Strong instruction-following
- Cost-effective for student projects
- Easy API integration

## 🐛 Known Issues

- None currently. If you find any, please open an issue!

## 📄 License

This project is created for educational purposes as part of Scaler Academy's Prompt Engineering course.

## 👨‍💻 Author

[Your Name]  
Scaler Academy - Prompt Engineering Assignment 01
