# Supabase setup

App-এর online backup Supabase দিয়ে চলে। Supabase-এর সব details শুধু একটা file-এ থাকে:

**[app/config.js](app/config.js)**

```js
window.ES_CONFIG = {
  supabaseUrl: 'https://xxxx.supabase.co',
  supabaseKey: 'sb_publishable_...',
};
```

এখন এখানে "English Speaking" project-এর details বসানো আছে, আর সব কাজ করছে। কিছু বদলাতে না চাইলে এই file-এ হাত দেওয়ার দরকার নেই।

## নতুন Supabase project ব্যবহার করতে চাইলে

1. **Project বানাও:** supabase.com → New project।
2. **Table আর function বানাও:** Supabase → **SQL Editor** → New query। [supabase/setup.sql](supabase/setup.sql)-এর পুরো লেখা paste করে **Run** দাও। এটা একবারই করতে হয়।
3. **Details নাও:** Supabase → **Project Settings → API Keys**।
   - **Project URL** (`https://xxxx.supabase.co`)
   - **Publishable key** (`sb_publishable_...` দিয়ে শুরু)। না থাকলে legacy **anon public** key।
4. **বসাও:** [app/config.js](app/config.js)-এ `supabaseUrl` আর `supabaseKey`-এর জায়গায় এই দুটো বসাও।
5. **Push করো:** GitHub-এ push করলে Vercel নিজে থেকে নতুন version deploy করবে।

## সাবধান

- **`secret` বা `service_role` key কখনো `config.js`-এ দেবে না।** এই file website-এ সবাই দেখতে পায়। Publishable/anon key দেখা গেলেও সমস্যা নেই, কারণ table সরাসরি পড়া যায় না।
- Online backup বন্ধ রাখতে চাইলে দুটো value-ই খালি (`''`) রাখো। তখন app শুধু phone-এর ভেতরেই data রাখবে।
- Project বদলালে পুরোনো project-এর data নতুনটায় নিজে থেকে যাবে না। প্রত্যেক student-এর phone-এ data থেকে যায়, পরের বার app খুললে সেখান থেকে নতুন project-এ উঠে যাবে।
