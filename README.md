# G M Mostakim Azad · Portfolio

A static, responsive portfolio for GitHub Pages. No npm, backend, account credentials, database or build command needed. Fonts, portrait and the public résumé are stored in the site itself.

## ফোন বা কম্পিউটারে আগে দেখে নাও

ZIP extract করে `index.html` ব্রাউজারে খোলো। `assets` ফোল্ডারটি `index.html`-এর পাশেই রাখো।

## GitHub Pages-এ প্রকাশ

1. GitHub-এ নিজের username অনুযায়ী `USERNAME.github.io` নামে **Public** repository তৈরি করো।
2. ZIP extract করো। ZIP ফাইলটি নয়, ভেতরের `index.html`, `assets/`, `README.md` এবং সম্ভব হলে `.nojekyll` ফাইলটি repository-র মূল ফোল্ডারে আপলোড করো। কিছু file manager-এ dot file লুকানো থাকে; এই সাইটের জন্য ফাইলটি ঐচ্ছিক। `assets`-এর কাঠামো বদলাবে না। কম্পিউটারে পুরো ফোল্ডারের ভেতরের ফাইলগুলো একসঙ্গে drag-and-drop করা সুবিধাজনক।
3. **Commit changes** চাপো। এরপর **Settings → Pages → Deploy from a branch → main → / (root) → Save**।
4. প্রকাশ শেষ হলে **Settings → Pages**-এ দেখানো লিংক খোলো। ঠিকানাটি হবে `https://USERNAME.github.io/`। পরিবর্তন লাইভ হতে কয়েক মিনিট লাগতে পারে।

স্ক্রিপ্টটি navigator clipboard সমর্থন করলে চালু হয়; তা না হলেও ইমেইলের লিংক ও ঠিকানা সব সময় দেখা যাবে। সাইটটি subfolder-এও চলবে (যেমন project repository), কারণ স্টাইল, ছবি ও PDF-এর লিংক relative।

## প্রকাশের পর (ঐচ্ছিক)

- **Google:** Search Console-এ লাইভ ঠিকানাটি URL-prefix property হিসেবে যোগ করে verify করো। URL Inspection থেকে পেজটির indexing request করা যায়। Indexing বা ranking নিশ্চিত নয়।
- **Social previews:** `index.html`-এর `og:image`-এর relative path-টি তোমার প্রকৃত সাইটের পূর্ণ HTTPS URL দিয়ে বদলালে বেশি শেয়ারিং প্ল্যাটফর্ম preview পড়তে পারবে। উদাহরণ: `https://YOUR-USERNAME.github.io/assets/social-preview.png`। ইচ্ছে করলে একই সময়ে পূর্ণ URL-সহ `og:url` ও canonical link যোগ করো।
- **আপডেট:** লেখা/অভিজ্ঞতা `index.html`-এ, ডিজাইন `assets/style.css` ও `assets/color.css`-এ। নতুন ছবি দিলে `assets/portrait.jpg` বদলাও। PDF-টি আলাদা ফাইল, তাই কাজের তথ্য বদলালে সেটিও আপডেট করো।
- **Privacy:** মূল CV, বাসার ঠিকানা, অন্য ফোন নম্বর ও রেফারেন্স এই প্যাকেজে প্রকাশ করা হয়নি। WhatsApp বাটনে শুধু তোমার দেওয়া WhatsApp নম্বরটি লিংক করা হয়েছে। প্রকাশ করার আগে professional email এবং ছবি পাবলিক থাকবে কি না একবার দেখো।

## Files

- `index.html` — portfolio
- `assets/` — styles, script, portrait, public résumé, social artwork, icon and fonts
- `.nojekyll` — serve files as-is on GitHub Pages

The Manrope and Space Grotesk WOFF2 fonts are distributed under the SIL Open Font License; their notices are in `assets/`.

রং বদলাতে হোমপেজের **Try a color** থেকে Aurora, Sunset বা Ocean বেছে নাও। সাইট শেষ পছন্দটি এই ব্রাউজারে মনে রাখে। নিচের ডান কোণের WhatsApp বাটন ফোন ও ডেস্কটপে থাকে; লিংক পরিবর্তনের প্রয়োজন হলে `index.html`-এ `wa.me/` লিংকটি আপডেট করো।

যোগাযোগের অংশে মূল ইমেইল ও বিকল্প Gmail আলাদা ক্লিকযোগ্য লিংক হিসেবে আছে। Email me বাটন মূল ইমেইলে নতুন মেইল লিখতে ডিফল্ট ইমেইল অ্যাপ খুলবে; কেউ চাইলে যেকোনো ঠিকানা কপিও করতে পারবে।
