"use client";
import { FAQCategory } from "@/types/FaqCategories";
import { FAQ } from "@/types/faqTypes";
import { useState, useEffect } from "react";
import AccordionFAQ from "../FAQaccordion/AccordionFAQ";

async function fetchFaqData(catID?: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/faq-categories/category/${catID}`,
    { cache: "no-store" }
  );
  const data = await response.json();
  return data;
}

async function fetchFaqDataCategories() {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/faq-categories`,
    { cache: "no-store" }
  );
  const data = await response.json();
  return data;
}

export default function FaqClient({ lang }: { lang: string }) {
  const [faqData, setFaqData] = useState<FAQ[]>([]);
  const [faqCategoryData, setFaqCategoryData] = useState<FAQCategory[]>([]);
  const [category, setCategory] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const categories = await fetchFaqDataCategories();
      if (category == "") setCategory(categories.data[0]._id);
      setFaqCategoryData(categories.data);
    };

    const fetchFAQ = async () => {
      const data = await fetchFaqData(category);
      setFaqData(data.data);
    };

    fetchData();
    fetchFAQ();
  }, [category]);

  return (
    <div className="container overflow-x-hidden">
      <div className="flex items-stretch gap-4 border-b border-gray-200 px-2 overflow-x-auto">
        {faqCategoryData?.map((categoryFaq) => (
          <div
            key={categoryFaq._id}
            onClick={() => setCategory(categoryFaq._id)}
            className={`py-4 font-semibold text-xs md:text-sm lg:text-base whitespace-nowrap hover:cursor-pointer ${
              category == categoryFaq._id
                ? "text-primary border-b-2 border-b-primary hover:text-primary/90 hover:border-b-primary/90"
                : "text-gray-500 hover:text-gray-700 hover:border-b-2 hover:border-b-gray-200"
            } `}
          >
            {lang === "en" ? categoryFaq.name : categoryFaq.nameAr}
          </div>
        ))}
      </div>
      {faqData?.map((faq, index) => (
        <div key={index} className="my-6 grid gap-4">
          <AccordionFAQ lang={lang} faq={faq} />
        </div>
      ))}
    </div>
  );
}
