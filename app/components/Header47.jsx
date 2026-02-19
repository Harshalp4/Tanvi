"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";

export function Header47() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="flex flex-col gap-5 md:flex-row md:gap-12 lg:gap-20">
          <div className="w-full max-w-lg">
            <p className="mb-3 font-semibold md:mb-4">Foundation</p>
            <h1 className="text-6xl font-bold md:text-9xl lg:text-10xl">
              Engineered infrastructure
            </h1>
          </div>
          <div className="w-full max-w-lg">
            <p className="md:text-md">
              Tanvi Engineering & Infra Pvt Ltd is a full-scale integrated MEP
              and infrastructure engineering company. With a strong foundation
              in electrical engineering, we have expanded into ELV, fire safety,
              HVAC, public health engineering, and design-build
              solutions—delivering reliable, efficient, and regulation-compliant
              building systems across India.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 md:mt-8">
              <Button title="Learn">Learn</Button>
              <Button title="About us" variant="secondary">
                About us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
