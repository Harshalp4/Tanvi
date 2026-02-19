"use client";

import React, { Fragment } from "react";

export function Stats54() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container flex flex-col items-start">
        <div className="rb-12 mb-12 grid grid-cols-1 items-start justify-between gap-5 md:mb-18 md:grid-cols-2 md:gap-x-12 md:gap-y-8 lg:mb-20 lg:gap-x-20">
          <h1 className="text-4xl font-bold leading-[1.2] md:text-5xl lg:text-6xl">
            Ten years of uninterrupted system performance
          </h1>
          <p className="md:text-md">
            Tanvi Engineering maintains critical infrastructure across India.
            Our teams have logged over 50,000 maintenance interventions with
            99.2% uptime across all service lines.
          </p>
        </div>
        <div className="grid w-full auto-cols-fr grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Fragment>
            <div className="flex w-full flex-col items-center justify-center border border-border-primary p-8 text-center md:col-span-2 lg:col-span-1 lg:row-span-2">
              <p className="mb-2 text-10xl font-bold leading-[1.3] md:text-[4rem] lg:text-[5rem]">
                50,000+
              </p>
              <h2 className="text-md font-bold leading-[1.4] md:text-xl">
                Maintenance interventions completed
              </h2>
            </div>
            <div className="">
              <img
                src="https://relume-assets.s3.us-east-1.amazonaws.com/placeholder-image.svg"
                alt="Relume placeholder image"
                className="aspect-[3/2] size-full object-cover"
              />
            </div>
          </Fragment>
          <Fragment>
            <div className="flex w-full flex-col items-center justify-center border border-border-primary p-8 text-center">
              <p className="mb-2 text-10xl font-bold leading-[1.3] md:text-[4rem] lg:text-[5rem]">
                50,000+
              </p>
              <h2 className="text-md font-bold leading-[1.4] md:text-xl">
                Maintenance interventions completed
              </h2>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="https://relume-assets.s3.us-east-1.amazonaws.com/placeholder-image.svg"
                alt="Relume placeholder image"
                className="aspect-[3/2] size-full object-cover"
              />
            </div>
          </Fragment>
          <Fragment>
            <div className="flex w-full flex-col items-center justify-center border border-border-primary p-8 text-center order-2 md:order-1">
              <p className="mb-2 text-10xl font-bold leading-[1.3] md:text-[4rem] lg:text-[5rem]">
                50,000+
              </p>
              <h2 className="text-md font-bold leading-[1.4] md:text-xl">
                Maintenance interventions completed
              </h2>
            </div>
          </Fragment>
        </div>
      </div>
    </section>
  );
}
