# Blueprint Generator

أداة تاخد ملف الـ blueprint (JSON من [Blueprint](https://hager-ahmed-hassan.github.io/blueprint/)) وتطلّع منه موقع ستاتيك شغال:
لوحة تحكم، وشاشة لكل entity (قائمة / إضافة / تعديل / تفاصيل)، ببيانات المشروع نفسه، بيتحفظ في المتصفح.

- Angular 18 standalone، كل الحسابات في المتصفح — مفيش backend.
- الموقع المولّد: HTML/CSS/JS من غير أي مكتبات ومن غير build، بيتفتح بالدبل كليك، وفيه README.
- مفيش أي ملف بيترفع لأي سيرفر.

## التطوير

```bash
npm install
npm run start      # http://localhost:4200
npm run build      # dist/
```

## النشر

النسخة الستاتيك بتتنشر على GitHub Pages من branch `gh-pages` (base href: `/blueprint-generator/`).
