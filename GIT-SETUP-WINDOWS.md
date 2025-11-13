# نصب Git و دانلود پروژه (ویندوز)

این راهنما برای کسایی که اصلا Git نمیشناسن.

---

## قدم ۱: دانلود و نصب Git

### ۱.۱ دانلود Git

1. برو به این آدرس:
   ```
   https://git-scm.com/download/win
   ```

2. دانلود خودکار شروع میشه
   - فایل اسمش شبیه این هست: `Git-2.43.0-64-bit.exe`

### ۱.۲ نصب Git

1. فایل دانلود شده رو باز کن

2. پنجره نصب باز میشه. همه مراحل رو **Next** بزن:
   ```
   ✅ Next
   ✅ Next
   ✅ Next
   ... (حدود ۸-۱۰ بار Next)
   ✅ Install
   ✅ Finish
   ```

3. **نکته مهم:** توی یکی از مراحل میپرسه "Adjusting your PATH environment"
   - گزینه پیش‌فرض رو نگه دار (Git from the command line and also from 3rd-party software)
   - بعد Next بزن

### ۱.۳ تست کن که نصب شده

1. دکمه **Start** ویندوز رو بزن (گوشه پایین چپ)

2. تایپ کن: `cmd`

3. **Command Prompt** (صفحه سیاه) باز میشه

4. این دستور رو بنویس و Enter بزن:
   ```
   git --version
   ```

5. اگه چیزی شبیه این دیدی، یعنی نصب شده:
   ```
   git version 2.43.0.windows.1
   ```

**اگه خطا داد:** کامپیوتر رو یکبار Restart کن و دوباره تست کن.

---

## قدم ۲: دانلود پروژه از GitHub

### ۲.۱ باز کردن Command Prompt

1. دکمه **Start** رو بزن

2. تایپ کن: `cmd`

3. **Command Prompt** باز میشه

### ۲.۲ رفتن به محل مناسب

حالا باید بگی کجا میخوای پروژه رو دانلود کنی.

**مثال: دانلود توی Desktop**

این دستور رو بنویس:
```
cd Desktop
```
Enter بزن.

**یا مثلا توی Documents:**
```
cd Documents
```

**یا یک پوشه دلخواه:**
```
cd C:\Users\YourName\MyProjects
```

### ۲.۳ دانلود (Clone) پروژه

حالا این دستور رو بنویس (دقیقا همینطوری):
```
git clone https://github.com/YOUR-USERNAME/Front-test.git
```

**نکته:** جای `YOUR-USERNAME` باید آدرس واقعی گیت‌هاب خودت رو بذاری!

مثال:
```
git clone https://github.com/alimokhtari/Front-test.git
```

Enter بزن.

### ۲.۴ صبر کن

چیزی شبیه این نشون میده:
```
Cloning into 'Front-test'...
remote: Enumerating objects: 45, done.
remote: Counting objects: 100% (45/45), done.
remote: Compressing objects: 100% (35/35), done.
remote: Total 45 (delta 10), reused 45 (delta 10), pack-reused 0
Receiving objects: 100% (45/45), 25.30 KiB | 2.53 MiB/s, done.
Resolving deltas: 100% (10/10), done.
```

**تبریک! پروژه دانلود شد!** 🎉

---

## قدم ۳: باز کردن پروژه

### روش ۱: با File Explorer

1. دکمه **Start** رو بزن

2. **File Explorer** رو باز کن (پوشه‌ها)

3. برو به جایی که پروژه رو دانلود کردی:
   - اگه Desktop گفته بودی → Desktop
   - اگه Documents گفته بودی → Documents

4. پوشه **Front-test** رو میبینی

5. بازش کن

6. فایل **index.html** رو پیدا کن

7. روش دابل‌کلیک کن

8. با مرورگر باز میشه! ✅

### روش ۲: با VS Code (بهتره)

1. VS Code رو باز کن

2. `File` > `Open Folder`

3. پوشه **Front-test** رو پیدا کن و انتخاب کن

4. دکمه **Select Folder** رو بزن

5. پوشه باز میشه

6. فایل `index.html` رو باز کن

7. اگه Live Server داری:
   - راست‌کلیک روی فایل
   - `Open with Live Server`

8. اگه نداری:
   - روی `index.html` راست‌کلیک کن
   - `Reveal in File Explorer`
   - روی فایل دابل‌کلیک کن

---

## چک‌لیست: همه چی درست شده؟

- [ ] Git نصب شده (`git --version` کار میکنه)
- [ ] پروژه دانلود شده (پوشه Front-test وجود داره)
- [ ] فایل index.html رو پیدا کردی
- [ ] صفحه رو با مرورگر باز کردی
- [ ] صفحه درست نمایش داده میشه (رنگی و زیبا)

اگه همه اینا ✅ هست، آماده‌ای شروع کنی!

---

## مشکلات رایج

### ❌ مشکل: git: command not found

**علت:** Git نصب نشده یا PATH تنظیم نشده

**راه حل:**
1. کامپیوتر رو Restart کن
2. دوباره `git --version` رو امتحان کن
3. اگه بازم کار نکرد، Git رو دوباره نصب کن

---

### ❌ مشکل: Permission denied

**علت:** دسترسی نداری

**راه حل:**
1. Command Prompt رو ببند
2. روی `cmd` راست‌کلیک کن
3. `Run as administrator` رو بزن
4. دوباره دستور `git clone` رو اجرا کن

---

### ❌ مشکل: Repository not found

**علت:** آدرس گیت‌هاب اشتباهه

**راه حل:**
1. برو به صفحه گیت‌هاب پروژه
2. دکمه سبز **Code** رو بزن
3. آدرس رو کپی کن
4. دوباره امتحان کن

---

### ❌ مشکل: پوشه Front-test پیدا نمیکنم

**راه حل:**
1. توی Command Prompt این دستور رو بزن:
   ```
   dir
   ```
2. لیست پوشه‌ها رو نشون میده
3. Front-test رو باید ببینی

یا:

1. توی File Explorer جستجو کن: `Front-test`
2. پیداش میکنه

---

## آدرس گیت‌هاب پروژه

آدرس کامل پروژه رو باید خودت بدی، چون این پروژه مال خودته!

فرمت آدرس:
```
https://github.com/USERNAME/Front-test
```

مثال:
```
https://github.com/alimokhtari/Front-test
```

---

## دستورات مفید Git (اختیاری)

بعدا که میخوای تغییراتی بدی، این دستورات کمکت میکنن:

### دیدن وضعیت:
```
git status
```

### دیدن تغییرات:
```
git log
```

### دانلود آخرین نسخه:
```
git pull
```

(اگه پروژه رو آپدیت کردی تو گیت‌هاب)

---

## مراحل بعدی

الان که پروژه رو دانلود کردی:

1. ✅ فایل `index.html` رو باز کن
2. ✅ فایل `START-HERE.md` رو بخون
3. ✅ شروع به یادگیری کن!

---

## ویدیوهای آموزشی (اگه ترجیح میدی ویدیو ببینی)

**نصب Git روی ویندوز:**
- گوگل کن: "نصب git روی ویندوز"
- یوتیوب: "how to install git on windows"

**Clone کردن از GitHub:**
- گوگل کن: "git clone چیست"
- یوتیوب: "how to clone repository from github"

---

## خلاصه دستورات

```bash
# تست نصب Git
git --version

# رفتن به Desktop
cd Desktop

# دانلود پروژه (آدرس خودت رو بذار!)
git clone https://github.com/YOUR-USERNAME/Front-test.git

# رفتن توی پوشه پروژه
cd Front-test

# دیدن فایل‌ها
dir
```

---

**موفق باشی!** 🚀

اگه گیر کردی، تو Google یا YouTube جستجو کن. خیلی ساده‌ست! 💪

