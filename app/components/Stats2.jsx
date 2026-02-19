"use client";

import React from "react";

export function Stats2() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container flex flex-col items-start">
        <div className="rb-12 mb-12 grid grid-cols-1 items-start justify-between gap-5 md:mb-18 md:grid-cols-2 md:gap-x-12 md:gap-y-8 lg:mb-20 lg:gap-x-20">
          <div>
            <h3 className="text-4xl font-bold leading-[1.2] md:text-5xl lg:text-6xl">
              Trusted. Proven. Delivered.
            </h3>
          </div>
          <div>
            <p className="md:text-md">
              A decade of engineering excellence across India. Over 500 projects
              completed. Ten integrated service lines. Three strategic office
              locations serving the nation.
            </p>
          </div>
        </div>
        <div className="grid w-full grid-cols-1 items-start justify-start gap-y-8 md:grid-cols-3 md:gap-x-8 lg:gap-x-12 lg:gap-y-16">
          <div className="w-full border-l-2 border-border-primary pl-8">
            <p className="mb-2 text-10xl font-bold leading-[1.3] md:text-[4rem] lg:text-[5rem]">
              10+
            </p>
            <h3 className="text-md font-bold leading-[1.4] md:text-xl">
              Years of engineering excellence
            </h3>
          </div>
          <div className="w-full border-l-2 border-border-primary pl-8">
            <p className="mb-2 text-10xl font-bold leading-[1.3] md:text-[4rem] lg:text-[5rem]">
              500+
            </p>
            <h3 className="text-md font-bold leading-[1.4] md:text-xl">
              Projects delivered
            </h3>
          </div>
          <div className="w-full border-l-2 border-border-primary pl-8">
            <p className="mb-2 text-10xl font-bold leading-[1.3] md:text-[4rem] lg:text-[5rem]">
              10
            </p>
            <h3 className="text-md font-bold leading-[1.4] md:text-xl">
              Integrated service lines
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
