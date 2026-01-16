import SectionButton from "@/components/common/sectionButton/SectionButton";
import CountriesSliderClient from "./CountriesSliderClient";
import { Country, Root } from "@/types/countryTypes";
import { ReactElement } from "react";
import CardLoader from "@/components/common/cardLoader/CardLoader";

export async function getCountries(
  params: {

    isFeatured?: boolean;
    continent?: string;
    sortBy?: string;
    sortOrder?: string;
  } = {}
) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.append(key, String(value));
    }
  });

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/countries?${query.toString()}`,
    { cache: "no-store" }
  );

  if (!res.ok) throw new Error("Failed to fetch countries");

  const data: Root = await res.json();
  return data.data;
}

interface OurConturiesProps {
  lang: string;
  children: ReactElement;
  data: {
    sections: {
      ourCountries: {
        title: string;
        titleAr: string;
      };
    };
  };
}

export default async function OurCountriesSection({
  lang,
  children,
  data,
}: OurConturiesProps) {
  let countries: Country[] = [];

  try {
    const data = await getCountries();
    countries = data.countries;
  } catch (error) {
    console.error("Error fetching countries:", error);
  }


  return (
    <div
      id="our-conturies"
      className=" container mx-auto px-4 md:px-0 overflow-hidden "
    >
      <div>{children}</div>
      <section className=" overflow-visible">
        {countries.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <CardLoader />
            <CardLoader />
            <CardLoader />
          </div>
        ) : (
          <CountriesSliderClient lang={lang} countries={countries} />
        )}

        <SectionButton
          lang={lang}
          href="/travel-guide"
          titleEn={data.sections.ourCountries.title}
          titleAr={data.sections.ourCountries.titleAr}
        />
      </section>
    </div>
  );
}
