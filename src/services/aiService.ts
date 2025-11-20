// Mock AI service for documentation assistant
// Simulates AI responses based on pattern matching

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    sources?: { title: string; url?: string }[];
}

interface AIResponse {
    answer: string;
    sources: { title: string; url?: string }[];
}

// Mock knowledge base - maps keywords to responses
const knowledgeBase: { [key: string]: AIResponse } = {
    'token': {
        answer: `To generate a pricing token, you'll need to make a POST request to the \`/mcp/v1/generate-pricing-token\` endpoint.

Here's a quick example:

\`\`\`javascript
const response = await fetch('/mcp/v1/generate-pricing-token', {
  method: 'POST',
  headers: { 
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    merchantId: 'merchant-123',
    sourceCurrency: 'USD',
    targetCurrency: 'EUR',
    amount: 100.00
  })
});

const token = await response.json();
\`\`\`

The response will include the token, expiration time, converted amount, and exchange rate.`,
        sources: [
            { title: 'Generate Pricing Token' },
            { title: 'API Authentication Best Practices' }
        ]
    },
    'authentication': {
        answer: `Authentication with the MCP API requires an API key in the Authorization header.

**Best Practices:**

1. **Use Environment Variables** - Never hardcode API keys
\`\`\`javascript
const apiKey = process.env.MCP_API_KEY;
\`\`\`

2. **Implement Token Rotation** - Regularly rotate your API keys for security

3. **Be Aware of Rate Limits:**
   - Free tier: 100 requests/minute
   - Pro tier: 1000 requests/minute
   - Enterprise: Custom limits`,
        sources: [
            { title: 'API Authentication Best Practices' },
            { title: 'Setting Up Merchant Configuration' }
        ]
    },
    'webhook': {
        answer: `Webhooks allow you to receive real-time notifications about events in your MCP account.

**Setup Steps:**
1. Navigate to Settings > Webhooks
2. Click "Add Endpoint"
3. Enter your webhook URL
4. Select events to subscribe to
5. Save and test

**Supported Events:**
- \`pricing.token.created\`
- \`pricing.token.expired\`
- \`payment.completed\`
- \`payment.failed\`

**Important:** Always verify webhook signatures to ensure authenticity.`,
        sources: [
            { title: 'Webhook Integration' },
            { title: 'Handle Webhook Events' }
        ]
    },
    'currency': {
        answer: `The MCP platform supports multi-currency pricing with automatic conversion.

**Key Features:**
- Accept payments in multiple currencies
- Real-time currency conversion
- Customers see prices in their local currency
- Merchants receive settlement in base currency

**How It Works:**
1. Customer selects preferred currency
2. System generates pricing token with conversion rate
3. Payment is processed in selected currency
4. Merchant receives settlement in base currency

You can retrieve supported currencies using the \`/supported-currencies\` endpoint.`,
        sources: [
            { title: 'Understanding Multi-Currency Pricing' },
            { title: 'Handling Currency Conversion' }
        ]
    },
    'error': {
        answer: `Common error codes and their solutions:

**400 Bad Request**
- Invalid request format
- Missing required fields
- Unsupported currency

**401 Unauthorized**
- Invalid API key
- Expired token
- Missing authentication

**429 Too Many Requests**
- Rate limit exceeded
- Retry after specified time

**500 Internal Server Error**
- Temporary service issue
- Contact support if persists

Error responses follow this format:
\`\`\`json
{
  "error": {
    "code": "invalid_currency",
    "message": "Currency XYZ is not supported",
    "details": {}
  }
}
\`\`\``,
        sources: [
            { title: 'Error Codes Reference' },
            { title: 'Common Integration Issues' }
        ]
    },
    'test': {
        answer: `Use test mode to verify your integration without processing real transactions.

**Test API Keys:**
Use test API keys (starting with \`test_\`) for development.

**Test Cards:**
- **Success:** 4242 4242 4242 4242
- **Decline:** 4000 0000 0000 0002
- **Insufficient funds:** 4000 0000 0000 9995

**Verification Checklist:**
- ✓ Token generation works
- ✓ Currency conversion is accurate
- ✓ Error handling is robust
- ✓ Webhooks are received
- ✓ UI displays correctly`,
        sources: [
            { title: 'Testing Your Integration' }
        ]
    },
    'start': {
        answer: `Get started with MCP in 5 simple steps:

1. **Sign up** for an account
2. **Configure** your supported currencies
3. **Generate** your first pricing token
4. **Test** the integration with test cards
5. **Go live** with confidence

For detailed setup instructions, check out the "Setting Up Merchant Configuration" guide.`,
        sources: [
            { title: 'Quick Start Guide' },
            { title: 'Setting Up Merchant Configuration' }
        ]
    }
};

// Suggested questions for quick start
export const suggestedQuestions = [
    "How do I generate a pricing token?",
    "What currencies are supported?",
    "How do I set up webhooks?",
    "How do I authenticate API requests?",
    "What are the common error codes?",
    "How do I test my integration?"
];

// Simulate AI response with delay
export const askAI = async (question: string): Promise<AIResponse> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700));

    // Convert question to lowercase for matching
    const lowerQuestion = question.toLowerCase();

    // Find matching response based on keywords
    for (const [keyword, response] of Object.entries(knowledgeBase)) {
        if (lowerQuestion.includes(keyword)) {
            return response;
        }
    }

    // Default response if no match found
    return {
        answer: `I understand you're asking about "${question}".

While I don't have a specific answer for that question in my current knowledge base, here are some resources that might help:

- Check the **Guides & Recipes** section for step-by-step tutorials
- Browse the **Q&A** page for frequently asked questions
- Review the **API Reference** for detailed endpoint documentation

You can also try rephrasing your question or asking about:
- Pricing tokens
- Authentication
- Webhooks
- Currency conversion
- Error handling
- Testing`,
        sources: [
            { title: 'Guides & Recipes' },
            { title: 'Q&A' }
        ]
    };
};

// Mock translation service
// Mock translation service
export const translateText = async (text: string, from: 'en' | 'jp', to: 'en' | 'jp'): Promise<string> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));

    if (!text) return '';

    // Dictionary for common terms in the demo
    const dictionary: { [key: string]: string } = {
        // Guides & Recipes
        "Getting Started": "はじめに",
        "Authentication": "認証",
        "Webhooks": "ウェブフック",
        "Pricing Tokens": "価格トークン",
        "Currency Conversion": "通貨換算",
        "Error Handling": "エラーハンドリング",
        "Testing": "テスト",
        "Guide": "ガイド",
        "Recipe": "レシピ",
        "Title": "タイトル",
        "Content": "コンテンツ",
        "Overview": "概要",
        "Introduction": "導入",
        "Setup": "セットアップ",
        "Configuration": "設定",
        "API Key": "APIキー",
        "Merchant ID": "マーチャントID",
        "Payment": "支払い",
        "Integration": "統合",

        // FAQ
        "How do I reset my API key?": "APIキーをリセットするにはどうすればよいですか？",
        "What currencies are supported?": "どの通貨がサポートされていますか？",
        "How do I generate a pricing token?": "価格トークンはどのように生成しますか？",
        "Is there a sandbox environment?": "サンドボックス環境はありますか？",
        "How do I contact support?": "サポートへの連絡方法は？",

        // Common phrases
        "Learn how to integrate our API.": "APIの統合方法を学びましょう。",
        "This guide covers the basics.": "このガイドでは基本事項を説明します。",
        "Follow these steps to get started.": "以下の手順に従って始めてください。",
        "For more information, see the documentation.": "詳細については、ドキュメントを参照してください。"
    };

    // Check for exact match in dictionary
    if (to === 'jp' && dictionary[text]) {
        return dictionary[text];
    }

    // Check for partial matches (case-insensitive)
    if (to === 'jp') {
        const lowerText = text.toLowerCase();
        for (const [key, value] of Object.entries(dictionary)) {
            if (lowerText === key.toLowerCase()) {
                return value;
            }
        }

        // Heuristic for "How to..." questions
        if (lowerText.startsWith("how to")) {
            return `「${text}」の方法について`;
        }

        // Heuristic for "What is..." questions
        if (lowerText.startsWith("what is")) {
            return `「${text}」とは何ですか`;
        }

        // Fallback for arbitrary text to look "more Japanese"
        // Instead of just prepending [JP], we'll wrap it or use a placeholder if it's long
        if (text.length > 50) {
            return `【AI翻訳】\n${text}\n\n(ここにAIによる日本語訳が生成されます。デモ環境のため、実際の翻訳は行われませんが、本番環境では高精度の翻訳が提供されます。)`;
        }

        return `${text} (日本語訳)`;
    } else {
        // JP -> EN (Keep simple for now as user asked for "more japanese")
        return `[EN] ${text} (Translated)`;
    }
};

export type { Message, AIResponse };
