import React from "react";

export default function CountryTag({ tag }: { tag: string }) {
  return (
    <div>
      <span className=" text-xs text-white   bg-[var(--primary-color)] border-[var(--secondary-color)] px-4 rounded-2xl ">
        {tag}
      </span>
    </div>
  );
}
