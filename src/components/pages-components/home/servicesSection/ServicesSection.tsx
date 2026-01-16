import React from "react";
import { ServicesGrid } from "./ServiceGrid";
import { Root } from "@/types/servicesType";

async function fetchServicesData() {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/services`
    );
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const services = (await response.json()) as Root;
    return services.data;
  } catch (error) {
    console.error("Error fetching services data:", error);
    return [];
  }
}
export default async function ServicesSection({
  children,
  lang,
}: {
  lang: string;
  children?: React.ReactNode;
}) {
  const data = await fetchServicesData();
  return (
    <div className="container mx-auto px-4 md:px-0">
      <div>{children}</div>
      <div>
        <ServicesGrid lang={lang} data={data} />
      </div>
    </div>
  );
}
