# Almounafies Frontend

A modern, comprehensive travel agency web application built with Next.js 15 and React 19. This project provides a dynamic platform for browsing and booking travel experiences, including hotels, city tours, and specialized travel packages.

## 🚀 Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **UI Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **State Management:** [Redux Toolkit](https://redux-toolkit.js.org/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Internationalization:** [next-i18next](https://github.com/i18next/next-i18next) & [i18next](https://www.i18next.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **HTTP Client:** [Axios](https://axios-http.com/)
- **Sliders:** [Swiper](https://swiperjs.com/)



### 🌍 Multilingual Support

- **Internationalization (i18n):** Full support for multiple languages with dynamic routing (e.g., `/[lang]/...`).
- **Language Switcher:** Easy-to-use component for toggling between languages.

### 🏨 Travel & Booking Modules

- **Hotels:** Browse and view details for hotels.
- **City Tours:** Explore and book tours within specific cities.
- **Travel Packages:**
  - **International Packages:** Trips across borders.
  - **Sea Cruise Packages:** Ocean and sea travel experiences.
  - **Special Packages:** Curated offers and seasonal deals.
- **Trips:** General trip listings and details.

### 📍 Destinations

- **Countries & Cities:** Dedicated pages for exploring destinations by country or city.
- **Dynamic Content:** Rich media and information for each location.

### 📚 Content & Resources

- **Blog:** Travel articles, tips, and news.
- **Travel Guide:** Comprehensive guides for travelers.
- **FAQs:** Frequently asked questions section.
- **Static Pages:** About Us, Contact, Services, Privacy Policy, Terms & Conditions.

### 🎨 UI/UX

- **Responsive Design:** Fully responsive layout optimized for mobile, tablet, and desktop.
- **Modern Animations:** Smooth transitions and effects using Framer Motion.
- **Interactive Elements:** Swiper sliders for image galleries and featured content.
- **WhatsApp Integration:** Direct floating button for quick customer support.

## 🛠️ Getting Started

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the development server:**

    ```bash
    npm run dev
    # or
    yarn dev
    ```

4.  **Open your browser:**
    Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 📂 Project Structure

- `src/app`: App Router pages and layouts.
- `src/components`: Reusable UI components (`common`, `layout`, `pages-components`).
- `src/features`: Redux slices and feature-specific logic.
- `src/styles`: Global styles and Tailwind configuration.
- `public`: Static assets.
