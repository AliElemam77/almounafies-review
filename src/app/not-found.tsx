'use client';

import Link from 'next/link';

export default function NotFound() {
  const handleGoBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = '/';
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center max-w-md mx-auto p-6">
        <div className="mb-6">
          <div className="text-6xl font-bold text-[#102e4f] mb-4">404</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            الصفحة غير موجودة
          </h2>
          <p className="text-gray-600 mb-6">
            عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها إلى موقع آخر.
          </p>
        </div>

        <div className="space-y-3">
          <Link
            href="/"
            className="inline-block w-full bg-[#102e4f] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#1a3d5f] transition-colors duration-200"
          >
            العودة للصفحة الرئيسية
          </Link>

          <button
            onClick={handleGoBack}
            className="w-full bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200"
          >
            العودة للصفحة السابقة
          </button>
        </div>
      </div>
    </div>
  );
}
