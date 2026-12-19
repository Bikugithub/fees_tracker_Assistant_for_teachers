# Schedule_and_fees_tracker_Assistant
# Teacher Tracker (Teacher Assistant)

A modern, responsive, bilingual (**English & বাংলা**) web application designed for private tutors and school teachers managing **Class 5 to Class 12** batches. Built with a refined Slate & Glass interface, cloud sync via **Supabase**, installable **PWA** support, and direct **PDF** reporting.

🔗 **Live App:** [https://bikugithub.github.io/Teacher_Assistant/](https://bikugithub.github.io/Teacher_Assistant/)

---

## ✨ Key Features

* **Secure Cloud Sync & Teacher Profile**
  * Private teacher authentication (Email & Password) backed by **Supabase Auth** and **Row Level Security (RLS)**.
  * Editable Teacher Profile with Name, Area Covered, and auto-compressed Profile Photo upload.
* **Dynamic Class Management (Class 5 – 12)**
  * Add or remove classes (`+` / `−`) with optional custom batch labels.
  * Shared student roster per class—adding a student once automatically populates both **Attendance** and **Monthly Fees**.
* **Area-Wise Student Filtering**
  * Assign an Area/Location to each student and switch between areas with a single tap to filter students and recalculate fee totals dynamically.
* **Custom-Date Attendance Tracker**
  * Add only the exact class days you teach using the **`+ Date`** single or multi-day picker.
  * **Future dates are locked** automatically so attendance can only be recorded up to the current date.
  * Smooth 3-tap status cycle: **Present (`✓`)** → **Absent (`✕`)** → **Clear**, with live present-day totals.
* **Personalized Monthly Fee Tracker (`Jan – Dec`)**
  * 3-tap status cycle with tactile animations: **Paid (`✓`)** → **Due (`Due`)** → **Clear**.
  * Individual student **Total Collected (₹) & Due (₹)** at the end of each row, plus a **month-wise total amount collected** summary row at the bottom.
* **3-Section Holiday & Leave Tracker**
  * **Given by Teacher** — class-specific holidays.
  * **National & State Holidays** — built-in state-wise holiday directory with instant **Show All** viewing and optional cloud save.
  * **Leave Taken by Student** — dedicated log linked to students in the active class.
* **Direct PDF Export**
  * Download formatted, print-ready **PDF reports** for Attendance and Monthly Fees featuring the Teacher's Name, Month, and Area-wise student categorization.
* **Bilingual UI, App Guidance & PWA**
  * Instant **English / বাংলা** toggle and **Dark / Light** theme switcher.
  * Built-in contextual **Guide (`?`)** on every screen in both languages.
  * Installable as a standalone **Progressive Web App (PWA)** on Android, iOS, Windows, and macOS.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | HTML5, CSS3 (Grid, Flexbox, Glassmorphism), Vanilla JavaScript (ES6 Modules) |
| **Backend & Auth** | Supabase (PostgreSQL, Auth, Storage, Row Level Security) |
| **PDF Generation** | `html2pdf.js` |
| **Installable App** | Progressive Web App (`manifest.json` + Service Worker `sw.js`) |
| **Hosting** | GitHub Pages |

---

## 📁 Project Structure

```text
Teacher_Assistant/
├── index.html       # Main application layout & modals
├── style.css        # Responsive Slate & Glass UI, animations & mobile dock
├── app.js           # Core logic, Supabase sync, filters & PDF export
├── i18n.js          # English & Bengali translations + page-by-page guides
├── config.js        # Supabase project URL & publishable key
├── manifest.json    # PWA installation metadata
├── sw.js            # Service Worker for offline shell caching
├── icon.svg         # App icon & favicon
├── LICENSE          # MIT License
└── README.md        # Project documentation
```

---

## 🚀 Getting Started (Self-Hosting)

1. **Fork or Clone** this repository.
2. Create a free project on [Supabase](https://supabase.com) and run the SQL schema to create the `profiles`, `classes`, `students`, `attendance`, `fee_payments`, and `holidays` tables with Row Level Security (RLS) enabled, plus a public `avatars` storage bucket.
3. Update `config.js` with your own Supabase **Project URL** and **Publishable Key**:
   ```javascript
   export const SUPABASE_URL = "[https://your-project-id.supabase.co](https://your-project-id.supabase.co)";
   export const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_your_key_here";
   ```
4. Enable **GitHub Pages** under **Settings → Pages** (`Branch: main`, `Folder: /(root)`).
5. Add your live GitHub Pages URL to **Supabase → Authentication → URL Configuration**.

---

## 📱 Installing on Mobile

* **Android (Chrome / Brave):** Open the live link and tap **Install App** in the top bar (or browser menu `⋮` → *Install app*).
* **iOS (Safari):** Open the live link, tap the **Share** button, and select **Add to Home Screen**.

---

## 📄 License

This project is open-source and available under the [MIT License](./LICENSE).
