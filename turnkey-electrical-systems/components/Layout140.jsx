"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Layout140() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container max-w-lg text-center">
        <p className="mb-3 font-semibold md:mb-4">Standards</p>
        <p className="mb-5 text-lg font-bold leading-[1.4] md:mb-6 md:text-2xl">
          We work to NBC, IS codes, Indian Electricity Act 2003, CEA Safety
          Regulations 2010, and IEC standards.
        </p>
        <div className="mt-6 flex items-center justify-center gap-x-4 md:mt-8">
          <Button title="Learn" variant="secondary">
            Learn
          </Button>
          <Button
            title="→"
            variant="link"
            size="link"
            iconRight={<RxChevronRight />}
          >
            →
          </Button>
        </div>
      </div>
    </section>
  );
}
