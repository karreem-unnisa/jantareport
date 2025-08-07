# JantaReport - Voice-First Civic Issue Reporting Platform

A comprehensive civic engagement platform designed for low-literate rural users with advanced AI/ML capabilities.

## 🚀 Features

### Core Functionality
- **Voice-First Interface**: Record issues using voice with automatic transcription
- **Multi-Language Support**: Hindi, Telugu, Tamil, Bengali, Marathi, and English
- **Regional Issue Tracking**: Location-based issue reporting and viewing
- **Public Transparency**: All issues are publicly visible for accountability

### AI/ML Capabilities
- **Automatic Issue Categorization**: Uses NLP to classify issues into categories
- **Sentiment Analysis**: Prioritizes issues based on emotional urgency
- **Smart Priority Scoring**: Combines sentiment, keywords, and category for priority
- **Keyword Extraction**: Identifies key terms for better searchability
- **Text Summarization**: Generates concise summaries for long issue descriptions
- **Language Detection**: Automatically detects the language of submitted text

### Accessibility Features
- **Large Touch Targets**: Optimized for mobile and rural users
- **Voice Guidance**: Text-to-speech for all interactions
- **Minimal Text UI**: Icon-heavy interface with clear visual hierarchy
- **Offline Capability**: Local storage fallback for poor connectivity

## 🛠 Technology Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for responsive design
- **Lucide React** for consistent iconography
- **Web APIs**: MediaRecorder, Speech Recognition, Speech Synthesis

### AI/ML Integration
- **Hugging Face Transformers**: For NLP tasks
- **Sentiment Analysis**: Twitter RoBERTa model
- **Zero-Shot Classification**: BART model for categorization
- **Text Summarization**: BART CNN model

### Browser APIs
- **MediaRecorder API**: Voice recording
- **Web Speech API**: Speech-to-text and text-to-speech
- **LocalStorage**: Offline data persistence

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Modern web browser with microphone access

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-org/janta-report.git
cd janta-report
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Add your API keys to .env file
```

4. Start the development server:
```bash
npm run dev
```

### API Keys Setup

For full AI functionality, you'll need:

1. **Hugging Face API Key** (Free tier available):
   - Sign up at https://huggingface.co/
   - Generate API key in settings
   - Add to `.env` as `VITE_HUGGINGFACE_API_KEY`

2. **Optional - OpenAI API Key** (for advanced features):
   - Sign up at https://openai.com/
   - Add to `.env` as `VITE_OPENAI_API_KEY`

## 🏗 Architecture

### Component Structure
```
src/
├── components/
│   ├── LanguageSelector.tsx    # Multi-language onboarding
│   ├── HomePage.tsx           # Main dashboard
│   ├── SubmitIssue.tsx        # Issue submission with AI
│   ├── PublicFeed.tsx         # Issue browsing with filters
│   └── AdminPanel.tsx         # Issue management
├── utils/
│   ├── nlpUtils.ts           # AI/ML processing
│   ├── speechUtils.ts        # Voice processing
│   └── translations.ts       # Multi-language support
├── hooks/
│   └── useVoiceRecording.ts  # Voice recording logic
└── types.ts                  # TypeScript definitions
```

### AI/ML Pipeline
1. **Text Input** → Language Detection
2. **Content Analysis** → Sentiment + Keywords + Category
3. **Priority Calculation** → Urgency scoring
4. **Summarization** → Concise description generation
5. **Storage** → Enhanced issue object with AI metadata

## 📱 Usage

### For Citizens
1. **Select Language**: Choose from 6 supported languages
2. **Choose Region**: Select your administrative area
3. **Report Issue**: Use voice recording or text input
4. **AI Enhancement**: System automatically categorizes and prioritizes
5. **Track Progress**: View status updates on submitted issues

### For Administrators
1. **Dashboard Overview**: View statistics and priority issues
2. **Filter & Search**: Use AI-generated tags and categories
3. **Status Management**: Update issue progress
4. **Analytics**: Sentiment analysis and priority insights

## 🌐 Deployment

### Frontend Deployment
- **Vercel**: `npm run build` → Deploy to Vercel
- **Netlify**: Connect GitHub repo for auto-deployment
- **GitHub Pages**: Use `gh-pages` for static hosting

### Backend Integration (Future)
- **Node.js/Express**: REST API for issue management
- **PostgreSQL**: Persistent data storage
- **Firebase**: Real-time updates and authentication
- **AWS S3**: Audio file storage

## 🔧 Configuration

### Environment Variables
```env
VITE_HUGGINGFACE_API_KEY=hf_your_key_here
VITE_OPENAI_API_KEY=sk-your_key_here
VITE_GOOGLE_CLOUD_API_KEY=your_key_here
```

### Customization
- **Languages**: Add new languages in `translations.ts`
- **Regions**: Modify region list in `HomePage.tsx`
- **Categories**: Update issue categories in `types.ts`
- **AI Models**: Change models in `nlpUtils.ts`

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Hugging Face** for open-source NLP models
- **Web Speech API** for browser-based voice processing
- **Tailwind CSS** for rapid UI development
- **Lucide** for beautiful icons

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Email: support@jantareport.org
- Documentation: https://docs.jantareport.org

---

**JantaReport** - Empowering communities through transparent, AI-enhanced civic engagement.