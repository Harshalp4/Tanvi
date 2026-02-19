"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
} from "@relume_io/relume-ui";
import React from "react";
import { RxPlus } from "react-icons/rx";

export function Faq4() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container max-w-lg">
        <div className="rb-12 mb-12 text-center md:mb-18 lg:mb-20">
          <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Questions
          </h2>
          <p className="md:text-md">
            Find answers about our PHE services, timelines, and compliance
            standards
          </p>
        </div>
        <Accordion
          type="multiple"
          className="grid items-start justify-stretch gap-4"
        >
          <AccordionItem
            value="item-0"
            className="border border-border-primary px-5 md:px-6"
          >
            <AccordionTrigger
              icon={
                <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
              }
              className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
            >
              What does PHE include?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Public health engineering covers water supply systems, treatment
              plants, distribution networks, and drainage solutions. We design
              and build complete systems tailored to your building's capacity
              and regulatory requirements. Our work ensures safe, reliable water
              delivery for residential, commercial, and industrial facilities.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="item-1"
            className="border border-border-primary px-5 md:px-6"
          >
            <AccordionTrigger
              icon={
                <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
              }
              className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
            >
              How long do projects take?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Timeline depends on project scope and complexity. Small
              installations may take weeks, while large infrastructure projects
              span several months. We provide detailed schedules during the
              proposal phase and maintain transparency throughout execution.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="item-2"
            className="border border-border-primary px-5 md:px-6"
          >
            <AccordionTrigger
              icon={
                <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
              }
              className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
            >
              Are you compliant with regulations?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Yes. Tanvi Engineering follows all Maharashtra and national water
              quality standards, building codes, and environmental regulations.
              Our designs are reviewed and approved by relevant authorities
              before implementation.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="item-3"
            className="border border-border-primary px-5 md:px-6"
          >
            <AccordionTrigger
              icon={
                <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
              }
              className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
            >
              Do you offer maintenance contracts?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              We provide annual maintenance contracts (AMC) that cover
              inspections, repairs, and system optimization. These keep your
              water infrastructure running efficiently and extend equipment
              lifespan significantly.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="item-4"
            className="border border-border-primary px-5 md:px-6"
          >
            <AccordionTrigger
              icon={
                <RxPlus className="size-7 shrink-0 text-text-primary transition-transform duration-300 md:size-8" />
              }
              className="md:py-5 md:text-md [&[data-state=open]>svg]:rotate-45"
            >
              Can you handle large-scale projects?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Absolutely. We've engineered water systems for Mumbai Metro, Pune
              Metro, and major healthcare facilities. Our team and resources
              scale to meet infrastructure demands of any size.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <div className="mx-auto mt-12 max-w-md text-center md:mt-18 lg:mt-20">
          <h4 className="mb-3 text-2xl font-bold md:mb-4 md:text-3xl md:leading-[1.3] lg:text-4xl">
            Need more help?
          </h4>
          <p className="md:text-md">
            Reach out directly for specific questions about your project
          </p>
          <div className="mt-6 md:mt-8">
            <Button title="Contact us" variant="secondary">
              Contact us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
