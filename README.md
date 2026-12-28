# Ghanwa — غنوة

**غنوة (Ghanwa)** هو موقع ويب عربي سريع وأنيق لعرض كلمات الأغاني العربية والبحث فيها، يضم مكتبة ضخمة تتجاوز **1,115 أغنية** من أكثر من **240 فناناً وفنانة** بمختلف الألوان الموسيقية (بوب، راب وتراب مصري، طرب وكلاسيكيات، إندي، خليجي، شامي، ومغاربي).

**Ghanwa** is a fast, RTL-first Arabic lyrics web application featuring **1,115+ Arabic songs** across **240+ artists**, complete with full lyrics, highlighted choruses, official cover artwork, and direct Spotify & YouTube links.

---

## المميزات | Features

- **مكتبة ضخمة ومتنوعة**: 1,115 أغنية عربية كاملة مع الأغلفة الرسمية وروابط الاستماع المباشرة على **Spotify** و **YouTube**.
- **4 أشكال وتصاميم قابلة للتبديل الفوري**:
  - **فينيل الليل (Vinyl Lounge)**: تصميم استوديو ليلي بأسطوانات فينيل وتقسيم جانبي مريح للقراءة.
  - **مجلة طرب (Editorial Magazine)**: طابع ورقي أدبي فاتح بخط *Amiri* وقائمة فهرس من عمودين.
  - **سينما المسرح (Cinema Stage)**: بوسترات درامية طولية وخلفيات عرض سينمائية.
  - **نجمي كلاسيك (Starry Midnight)**: سماء ليلية سوداء بالنجوم المتلألئة.
- **بحث عربي ذكي وفوري**: يدعم البحث بالعربي والإنجليزي والفرانكو، مع تطبيع الحروف العربية (أ/إ/آ، ة/ه، ى/ي) واختصار لوحة المفاتيح `/`.
- **تجربة قراءة مريحة**: تمييز اللازمة (الكورس) بلون بارز مختلف عن باقي الأبيات، التحكم في حجم الخط، وزر لنسخ الكلمات بضغطة واحدة.
- **أداء سريع**: تحميل تدريجي لقائمة الأغاني وتقسيم بيانات المكتبة لملفات خفيفة ومنظمة.

---

## التقنيات المستخدمة | Tech Stack

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS v4**
- **Lucide React** (Icons)
- **Google Fonts**: `Cairo`, `Alexandria`, `Amiri`

---

## التشغيل المحلي | Getting Started

```bash
# 1. تثبيت الحزم | Install dependencies
npm install

# 2. تشغيل خادم التطوير | Start development server (http://localhost:3000)
npm run dev

# 3. التحقق من الأنواع | Type-check
npm run lint

# 4. بناء نسخة الإنتاج | Build for production
npm run build
```

---

## هيكل المشروع | Project Structure

```text
├── index.html                  # RTL entry point & Arabic typography
├── src/
│   ├── App.tsx                 # Hash routing & persisted theme state
│   ├── index.css               # Tailwind CSS v4 & custom styles
│   ├── theme/
│   │   └── themes.ts           # 4 visual themes configuration
│   ├── components/
│   │   ├── HomePage.tsx        # Search, artist filters & 4 catalog layouts
│   │   ├── SongPage.tsx        # Lyrics reader, font scaling & listen links
│   │   ├── StyleSwitcher.tsx   # Live 4-style switcher UI
│   │   ├── ThemeBackdrop.tsx   # Theme-specific ambient backdrops
│   │   ├── SongCover.tsx       # Resilient cover image with fallback
│   │   └── StarryBackground.tsx
│   ├── data/
│   │   ├── songs.ts            # Unified songs barrel & TypeScript types
│   │   └── chunks/             # Modular song data chunks (part1..part13)
│   └── utils/
│       └── arabicSearch.ts     # Arabic normalization & query matching
```
