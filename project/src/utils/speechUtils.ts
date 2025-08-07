export class SpeechUtils {
  private static synthesis = window.speechSynthesis;
  private static recognition: any = null;

  static async speakText(text: string, language: string = 'en-US'): Promise<void> {
    return new Promise((resolve) => {
      if (!this.synthesis) {
        resolve();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = this.getLanguageCode(language);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      
      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();
      
      this.synthesis.speak(utterance);
    });
  }

  static startListening(language: string = 'en-US'): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        reject(new Error('Speech recognition not supported'));
        return;
      }

      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      this.recognition = new SpeechRecognition();
      
      this.recognition.lang = this.getLanguageCode(language);
      this.recognition.continuous = false;
      this.recognition.interimResults = false;

      this.recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        resolve(transcript);
      };

      this.recognition.onerror = (event: any) => {
        reject(new Error(`Speech recognition error: ${event.error}`));
      };

      this.recognition.start();
    });
  }

  static stopListening(): void {
    if (this.recognition) {
      this.recognition.stop();
    }
  }

  private static getLanguageCode(language: string): string {
    const languageMap: { [key: string]: string } = {
      'english': 'en-US',
      'hindi': 'hi-IN',
      'telugu': 'te-IN',
      'tamil': 'ta-IN',
      'bengali': 'bn-IN',
      'marathi': 'mr-IN'
    };
    
    return languageMap[language] || 'en-US';
  }
}