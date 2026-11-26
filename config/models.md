# إعدادات النماذج في dsh — انسخها كما هي (بدون مفاتيح هنا)

أضف كل مزوّد في dsh من: Settings ← Models ← Add a custom provider.
البروتوكول لكل المزوّدين: `openai-completions`. لا تضع أي مفتاح في أي ملف.

## 1) الأساسي — Inkling 2 Small عبر OpenRouter

- Provider ID: `openrouter`
- Display name: `OpenRouter`
- Base URL: `https://openrouter.ai/api/v1`
- Protocol: `openai-completions`
- API key: مفتاح OpenRouter المجاني (من openrouter.ai/keys — بريد فقط، بدون بطاقة)
- Model: `thinkingmachines/inkling-2-small:free`
- Context window: `1048576`
- الحد المجاني: 20 طلباً/دقيقة، 50 طلباً/يوم

## 2) الاحتياطي الأول — Qwen3.8-27B عبر Groq

- Provider ID: `groq`
- Display name: `Groq`
- Base URL: `https://api.groq.com/openai/v1`
- Protocol: `openai-completions`
- API key: مفتاح Groq المجاني (من console.groq.com — بريد فقط، بدون بطاقة)
- Model: `qwen/qwen3.8-27b`
- Context window: `262144`
- الحد المجاني: 30 طلباً/دقيقة، 1,000 طلب/يوم، 200,000 رمز/يوم

## 3) الاحتياطي الثاني — للتجربة فقط، بدون مفتاح — Pollinations

- Provider ID: `pollinations`
- Display name: `Pollinations`
- Base URL: `https://text.pollinations.ai/openai`
- Protocol: `openai-completions`
- API key: `no-key` (قيمة وهمية؛ الخدمة تتجاهلها)
- Model: `openai-fast`
- Context window: `4096`
- Max output tokens: `800`
- الحد: طلب واحد كل 45 ثانية، 100 رد/يوم
