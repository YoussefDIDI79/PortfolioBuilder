# نشر موقع SparkBubble على Vercel

## خطوات النشر:

### 1. رفع المشروع إلى GitHub
```bash
git init
git add .
git commit -m "Initial commit - SparkBubble Portfolio"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### 2. ربط Vercel بـ GitHub
1. اذهب إلى [vercel.com](https://vercel.com)
2. سجل دخول بحساب GitHub
3. اختر "Import Project"
4. اختر مستودع SparkBubble الخاص بك

### 3. إعدادات النشر في Vercel:
- **Framework Preset**: Other
- **Root Directory**: ./
- **Build Command**: `cd client && npm install && npm run build`
- **Output Directory**: `client/dist`
- **Install Command**: `npm install`

### 4. متغيرات البيئة (اختياري):
إذا كنت تستخدم قاعدة بيانات أو خدمات خارجية، أضف متغيرات البيئة في إعدادات Vercel.

### 5. نشر الفيديو:
- ضع ملف `ss.mp4` في مجلد `public/ss.mp4`
- الموقع سيعرض الفيديو تلقائياً كخلفية

## الملفات المنشأة للنشر:

### ✅ `vercel.json`
- تكوين Vercel للموقع
- توجيه المسارات
- إعدادات البناء

### ✅ `api/contact.js`  
- API للتواصل (Serverless Function)
- يعمل بدون سيرفر منفصل
- يدعم CORS تلقائياً

### ✅ `client/package.json`
- تبعيات العميل منفصلة
- أوامر البناء المحسّنة

## بعد النشر:

الموقع سيكون متاح على:
- `https://your-project-name.vercel.app`
- يمكنك ربط نطاق مخصص لاحقاً

## المميزات المضمنة:
- ✅ SSL تلقائي (HTTPS)
- ✅ CDN عالمي  
- ✅ تحديث تلقائي عند رفع كود جديد
- ✅ Preview لكل Pull Request
- ✅ Analytics مدمجة

## الأداء والتحسين:
- ✅ Static Site Generation
- ✅ Serverless Functions للـ API
- ✅ تحميل سريع عالمياً
- ✅ تحسين تلقائي للصور

---

🎉 **موقعك جاهز للنشر على Vercel!** 

فقط ارفع الكود إلى GitHub واتبع الخطوات أعلاه.