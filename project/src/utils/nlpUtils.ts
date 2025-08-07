import { HfInference } from '@huggingface/inference';

// Initialize Hugging Face client (you'd use your API key in production)
const hf = new HfInference(import.meta.env.VITE_HUGGINGFACE_API_KEY || '');

export interface SentimentResult {
  label: string;
  score: number;
}

export interface CategoryPrediction {
  category: string;
  confidence: number;
}

export interface LanguageDetection {
  language: string;
  confidence: number;
}

export class NLPUtils {
  // Sentiment Analysis - helps prioritize urgent issues
  static async analyzeSentiment(text: string): Promise<SentimentResult> {
    try {
      const result = await hf.textClassification({
        model: 'cardiffnlp/twitter-roberta-base-sentiment-latest',
        inputs: text
      });
      
      return {
        label: result[0].label,
        score: result[0].score
      };
    } catch (error) {
      console.error('Sentiment analysis failed:', error);
      return { label: 'NEUTRAL', score: 0.5 };
    }
  }

  // Auto-categorize issues using NLP
  static async categorizeIssue(text: string): Promise<CategoryPrediction> {
    try {
      // Use zero-shot classification for issue categorization
      const result = await hf.zeroShotClassification({
        model: 'facebook/bart-large-mnli',
        inputs: text,
        parameters: {
          candidate_labels: [
            'road infrastructure problems',
            'water supply issues', 
            'electricity power problems',
            'sanitation waste management',
            'education school issues',
            'healthcare medical problems',
            'other civic issues'
          ]
        }
      });

      const categoryMap: { [key: string]: string } = {
        'road infrastructure problems': 'roads',
        'water supply issues': 'water',
        'electricity power problems': 'electricity',
        'sanitation waste management': 'sanitation',
        'education school issues': 'education',
        'healthcare medical problems': 'healthcare',
        'other civic issues': 'other'
      };

      return {
        category: categoryMap[result.labels[0]] || 'other',
        confidence: result.scores[0]
      };
    } catch (error) {
      console.error('Issue categorization failed:', error);
      return { category: 'other', confidence: 0.5 };
    }
  }

  // Detect language for better regional support
  static async detectLanguage(text: string): Promise<LanguageDetection> {
    try {
      // Simple language detection based on character patterns
      const hindiPattern = /[\u0900-\u097F]/;
      const teluguPattern = /[\u0C00-\u0C7F]/;
      const tamilPattern = /[\u0B80-\u0BFF]/;
      const bengaliPattern = /[\u0980-\u09FF]/;
      const marathiPattern = /[\u0900-\u097F]/; // Similar to Hindi

      if (hindiPattern.test(text)) {
        return { language: 'hindi', confidence: 0.9 };
      } else if (teluguPattern.test(text)) {
        return { language: 'telugu', confidence: 0.9 };
      } else if (tamilPattern.test(text)) {
        return { language: 'tamil', confidence: 0.9 };
      } else if (bengaliPattern.test(text)) {
        return { language: 'bengali', confidence: 0.9 };
      } else {
        return { language: 'english', confidence: 0.8 };
      }
    } catch (error) {
      console.error('Language detection failed:', error);
      return { language: 'english', confidence: 0.5 };
    }
  }

  // Extract key information from issue text
  static async extractKeywords(text: string): Promise<string[]> {
    try {
      // Simple keyword extraction using common civic issue terms
      const keywords = [
        'pothole', 'road', 'water', 'electricity', 'power', 'garbage',
        'school', 'hospital', 'drainage', 'street light', 'bus stop',
        'broken', 'damaged', 'not working', 'problem', 'issue'
      ];

      const foundKeywords = keywords.filter(keyword => 
        text.toLowerCase().includes(keyword.toLowerCase())
      );

      return foundKeywords;
    } catch (error) {
      console.error('Keyword extraction failed:', error);
      return [];
    }
  }

  // Priority scoring based on sentiment and keywords
  static calculatePriority(
    sentiment: SentimentResult, 
    keywords: string[], 
    category: string
  ): 'low' | 'medium' | 'high' | 'urgent' {
    let score = 0;

    // Sentiment scoring
    if (sentiment.label === 'NEGATIVE') score += 3;
    else if (sentiment.label === 'NEUTRAL') score += 1;

    // Keyword-based urgency
    const urgentKeywords = ['broken', 'damaged', 'emergency', 'urgent', 'dangerous'];
    const hasUrgentKeywords = keywords.some(k => 
      urgentKeywords.some(uk => k.toLowerCase().includes(uk))
    );
    if (hasUrgentKeywords) score += 4;

    // Category-based priority
    const highPriorityCategories = ['healthcare', 'water', 'electricity'];
    if (highPriorityCategories.includes(category)) score += 2;

    if (score >= 7) return 'urgent';
    if (score >= 5) return 'high';
    if (score >= 3) return 'medium';
    return 'low';
  }

  // Generate summary for long issues
  static async summarizeIssue(text: string): Promise<string> {
    try {
      if (text.length < 100) return text; // No need to summarize short text

      const result = await hf.summarization({
        model: 'facebook/bart-large-cnn',
        inputs: text,
        parameters: {
          max_length: 50,
          min_length: 20
        }
      });

      return result.summary_text;
    } catch (error) {
      console.error('Text summarization failed:', error);
      return text.substring(0, 100) + '...'; // Fallback to truncation
    }
  }

  // Translate text to different regional languages
  static async translateText(text: string, targetLanguage: string): Promise<string> {
    try {
      // This would use a translation model in production
      // For now, return original text as fallback
      console.log(`Translation to ${targetLanguage} requested for: ${text}`);
      return text;
    } catch (error) {
      console.error('Translation failed:', error);
      return text;
    }
  }
}