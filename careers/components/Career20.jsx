"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@relume_io/relume-ui";
import React from "react";
import { LuMapPin } from "react-icons/lu";
import { MdAccessTime } from "react-icons/md";
import { RxChevronRight } from "react-icons/rx";

export function Career20() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mb-12 max-w-lg md:mb-18 lg:mb-20">
          <p className="mb-3 font-semibold md:mb-4">Careers</p>
          <h2 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Open positions
          </h2>
          <p className="md:text-md">
            Find the role that matches your engineering ambitions and experience
            level.
          </p>
        </div>
        <Tabs defaultValue="view-all" className="flex flex-col justify-start">
          <TabsList className="no-scrollbar mb-12 ml-[-5vw] flex w-screen items-center overflow-auto pl-[5vw] md:ml-0 md:w-full md:pl-0 lg:flex-wrap">
            <TabsTrigger
              value="view-all"
              className="px-4 data-[state=active]:border data-[state=active]:border-border-primary data-[state=inactive]:border-transparent data-[state=active]:bg-transparent data-[state=active]:text-neutral-black"
            >
              View all
            </TabsTrigger>
            <TabsTrigger
              value="department-one"
              className="px-4 data-[state=active]:border data-[state=active]:border-border-primary data-[state=inactive]:border-transparent data-[state=active]:bg-transparent data-[state=active]:text-neutral-black"
            >
              Design
            </TabsTrigger>
            <TabsTrigger
              value="department-two"
              className="px-4 data-[state=active]:border data-[state=active]:border-border-primary data-[state=inactive]:border-transparent data-[state=active]:bg-transparent data-[state=active]:text-neutral-black"
            >
              Engineering
            </TabsTrigger>
            <TabsTrigger
              value="department-three"
              className="px-4 data-[state=active]:border data-[state=active]:border-border-primary data-[state=inactive]:border-transparent data-[state=active]:bg-transparent data-[state=active]:text-neutral-black"
            >
              Operations
            </TabsTrigger>
          </TabsList>
          <TabsContent
            value="view-all"
            className="data-[state=active]:animate-tabs"
          >
            <div className="flex flex-col gap-6 md:gap-8">
              <div className="border border-border-primary p-6 md:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 md:mb-8">
                  <div className="flex items-center gap-4">
                    <a href="#">
                      <h3 className="text-xl font-bold md:text-2xl">
                        Senior MEP engineer
                      </h3>
                    </a>
                    <p className="bg-background-secondary px-2 py-1 text-sm font-semibold">
                      Design
                    </p>
                  </div>
                  <a
                    className="focus-visible:ring-border-primary inline-flex gap-3 items-center justify-center whitespace-nowrap ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-0 text-text-primary gap-2 p-0"
                    href="#"
                  >
                    Apply now
                    <RxChevronRight />
                  </a>
                </div>
                <p className="mb-5 md:mb-6">
                  Lead mechanical and electrical systems design for large-scale
                  infrastructure projects across metro and commercial sectors.
                </p>
                <div className="flex flex-wrap gap-y-3">
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <LuMapPin className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Navi Mumbai</span>
                  </div>
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <MdAccessTime className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Full-time</span>
                  </div>
                </div>
              </div>
              <div className="border border-border-primary p-6 md:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 md:mb-8">
                  <div className="flex items-center gap-4">
                    <a href="#">
                      <h3 className="text-xl font-bold md:text-2xl">
                        Electrical systems technician
                      </h3>
                    </a>
                    <p className="bg-background-secondary px-2 py-1 text-sm font-semibold">
                      Engineering
                    </p>
                  </div>
                  <a
                    className="focus-visible:ring-border-primary inline-flex gap-3 items-center justify-center whitespace-nowrap ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-0 text-text-primary gap-2 p-0"
                    href="#"
                  >
                    Apply now
                    <RxChevronRight />
                  </a>
                </div>
                <p className="mb-5 md:mb-6">
                  Install and commission turnkey electrical systems for
                  commercial and institutional buildings with quality assurance
                  oversight.
                </p>
                <div className="flex flex-wrap gap-y-3">
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <LuMapPin className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Pune</span>
                  </div>
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <MdAccessTime className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Full-time</span>
                  </div>
                </div>
              </div>
              <div className="border border-border-primary p-6 md:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 md:mb-8">
                  <div className="flex items-center gap-4">
                    <a href="#">
                      <h3 className="text-xl font-bold md:text-2xl">
                        Fire safety auditor
                      </h3>
                    </a>
                    <p className="bg-background-secondary px-2 py-1 text-sm font-semibold">
                      Engineering
                    </p>
                  </div>
                  <a
                    className="focus-visible:ring-border-primary inline-flex gap-3 items-center justify-center whitespace-nowrap ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-0 text-text-primary gap-2 p-0"
                    href="#"
                  >
                    Apply now
                    <RxChevronRight />
                  </a>
                </div>
                <p className="mb-5 md:mb-6">
                  Conduct fire safety audits and compliance assessments for
                  commercial facilities using Maharashtra Fire Services
                  protocols.
                </p>
                <div className="flex flex-wrap gap-y-3">
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <LuMapPin className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Hyderabad</span>
                  </div>
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <MdAccessTime className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Full-time</span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent
            value="department-one"
            className="data-[state=active]:animate-tabs"
          >
            <div className="flex flex-col gap-6 md:gap-8">
              <div className="border border-border-primary p-6 md:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 md:mb-8">
                  <div className="flex items-center gap-4">
                    <a href="#">
                      <h3 className="text-xl font-bold md:text-2xl">
                        Senior MEP engineer
                      </h3>
                    </a>
                    <p className="bg-background-secondary px-2 py-1 text-sm font-semibold">
                      Design
                    </p>
                  </div>
                  <a
                    className="focus-visible:ring-border-primary inline-flex gap-3 items-center justify-center whitespace-nowrap ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-0 text-text-primary gap-2 p-0"
                    href="#"
                  >
                    Apply now
                    <RxChevronRight />
                  </a>
                </div>
                <p className="mb-5 md:mb-6">
                  Lead mechanical and electrical systems design for large-scale
                  infrastructure projects across metro and commercial sectors.
                </p>
                <div className="flex flex-wrap gap-y-3">
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <LuMapPin className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Navi Mumbai</span>
                  </div>
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <MdAccessTime className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Full-time</span>
                  </div>
                </div>
              </div>
              <div className="border border-border-primary p-6 md:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 md:mb-8">
                  <div className="flex items-center gap-4">
                    <a href="#">
                      <h3 className="text-xl font-bold md:text-2xl">
                        Electrical systems technician
                      </h3>
                    </a>
                    <p className="bg-background-secondary px-2 py-1 text-sm font-semibold">
                      Engineering
                    </p>
                  </div>
                  <a
                    className="focus-visible:ring-border-primary inline-flex gap-3 items-center justify-center whitespace-nowrap ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-0 text-text-primary gap-2 p-0"
                    href="#"
                  >
                    Apply now
                    <RxChevronRight />
                  </a>
                </div>
                <p className="mb-5 md:mb-6">
                  Install and commission turnkey electrical systems for
                  commercial and institutional buildings with quality assurance
                  oversight.
                </p>
                <div className="flex flex-wrap gap-y-3">
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <LuMapPin className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Pune</span>
                  </div>
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <MdAccessTime className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Full-time</span>
                  </div>
                </div>
              </div>
              <div className="border border-border-primary p-6 md:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 md:mb-8">
                  <div className="flex items-center gap-4">
                    <a href="#">
                      <h3 className="text-xl font-bold md:text-2xl">
                        Fire safety auditor
                      </h3>
                    </a>
                    <p className="bg-background-secondary px-2 py-1 text-sm font-semibold">
                      Engineering
                    </p>
                  </div>
                  <a
                    className="focus-visible:ring-border-primary inline-flex gap-3 items-center justify-center whitespace-nowrap ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-0 text-text-primary gap-2 p-0"
                    href="#"
                  >
                    Apply now
                    <RxChevronRight />
                  </a>
                </div>
                <p className="mb-5 md:mb-6">
                  Conduct fire safety audits and compliance assessments for
                  commercial facilities using Maharashtra Fire Services
                  protocols.
                </p>
                <div className="flex flex-wrap gap-y-3">
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <LuMapPin className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Hyderabad</span>
                  </div>
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <MdAccessTime className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Full-time</span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent
            value="department-two"
            className="data-[state=active]:animate-tabs"
          >
            <div className="flex flex-col gap-6 md:gap-8">
              <div className="border border-border-primary p-6 md:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 md:mb-8">
                  <div className="flex items-center gap-4">
                    <a href="#">
                      <h3 className="text-xl font-bold md:text-2xl">
                        Senior MEP engineer
                      </h3>
                    </a>
                    <p className="bg-background-secondary px-2 py-1 text-sm font-semibold">
                      Design
                    </p>
                  </div>
                  <a
                    className="focus-visible:ring-border-primary inline-flex gap-3 items-center justify-center whitespace-nowrap ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-0 text-text-primary gap-2 p-0"
                    href="#"
                  >
                    Apply now
                    <RxChevronRight />
                  </a>
                </div>
                <p className="mb-5 md:mb-6">
                  Lead mechanical and electrical systems design for large-scale
                  infrastructure projects across metro and commercial sectors.
                </p>
                <div className="flex flex-wrap gap-y-3">
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <LuMapPin className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Navi Mumbai</span>
                  </div>
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <MdAccessTime className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Full-time</span>
                  </div>
                </div>
              </div>
              <div className="border border-border-primary p-6 md:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 md:mb-8">
                  <div className="flex items-center gap-4">
                    <a href="#">
                      <h3 className="text-xl font-bold md:text-2xl">
                        Electrical systems technician
                      </h3>
                    </a>
                    <p className="bg-background-secondary px-2 py-1 text-sm font-semibold">
                      Engineering
                    </p>
                  </div>
                  <a
                    className="focus-visible:ring-border-primary inline-flex gap-3 items-center justify-center whitespace-nowrap ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-0 text-text-primary gap-2 p-0"
                    href="#"
                  >
                    Apply now
                    <RxChevronRight />
                  </a>
                </div>
                <p className="mb-5 md:mb-6">
                  Install and commission turnkey electrical systems for
                  commercial and institutional buildings with quality assurance
                  oversight.
                </p>
                <div className="flex flex-wrap gap-y-3">
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <LuMapPin className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Pune</span>
                  </div>
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <MdAccessTime className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Full-time</span>
                  </div>
                </div>
              </div>
              <div className="border border-border-primary p-6 md:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 md:mb-8">
                  <div className="flex items-center gap-4">
                    <a href="#">
                      <h3 className="text-xl font-bold md:text-2xl">
                        Fire safety auditor
                      </h3>
                    </a>
                    <p className="bg-background-secondary px-2 py-1 text-sm font-semibold">
                      Engineering
                    </p>
                  </div>
                  <a
                    className="focus-visible:ring-border-primary inline-flex gap-3 items-center justify-center whitespace-nowrap ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-0 text-text-primary gap-2 p-0"
                    href="#"
                  >
                    Apply now
                    <RxChevronRight />
                  </a>
                </div>
                <p className="mb-5 md:mb-6">
                  Conduct fire safety audits and compliance assessments for
                  commercial facilities using Maharashtra Fire Services
                  protocols.
                </p>
                <div className="flex flex-wrap gap-y-3">
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <LuMapPin className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Hyderabad</span>
                  </div>
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <MdAccessTime className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Full-time</span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent
            value="department-three"
            className="data-[state=active]:animate-tabs"
          >
            <div className="flex flex-col gap-6 md:gap-8">
              <div className="border border-border-primary p-6 md:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 md:mb-8">
                  <div className="flex items-center gap-4">
                    <a href="#">
                      <h3 className="text-xl font-bold md:text-2xl">
                        Senior MEP engineer
                      </h3>
                    </a>
                    <p className="bg-background-secondary px-2 py-1 text-sm font-semibold">
                      Design
                    </p>
                  </div>
                  <a
                    className="focus-visible:ring-border-primary inline-flex gap-3 items-center justify-center whitespace-nowrap ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-0 text-text-primary gap-2 p-0"
                    href="#"
                  >
                    Apply now
                    <RxChevronRight />
                  </a>
                </div>
                <p className="mb-5 md:mb-6">
                  Lead mechanical and electrical systems design for large-scale
                  infrastructure projects across metro and commercial sectors.
                </p>
                <div className="flex flex-wrap gap-y-3">
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <LuMapPin className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Navi Mumbai</span>
                  </div>
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <MdAccessTime className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Full-time</span>
                  </div>
                </div>
              </div>
              <div className="border border-border-primary p-6 md:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 md:mb-8">
                  <div className="flex items-center gap-4">
                    <a href="#">
                      <h3 className="text-xl font-bold md:text-2xl">
                        Electrical systems technician
                      </h3>
                    </a>
                    <p className="bg-background-secondary px-2 py-1 text-sm font-semibold">
                      Engineering
                    </p>
                  </div>
                  <a
                    className="focus-visible:ring-border-primary inline-flex gap-3 items-center justify-center whitespace-nowrap ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-0 text-text-primary gap-2 p-0"
                    href="#"
                  >
                    Apply now
                    <RxChevronRight />
                  </a>
                </div>
                <p className="mb-5 md:mb-6">
                  Install and commission turnkey electrical systems for
                  commercial and institutional buildings with quality assurance
                  oversight.
                </p>
                <div className="flex flex-wrap gap-y-3">
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <LuMapPin className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Pune</span>
                  </div>
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <MdAccessTime className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Full-time</span>
                  </div>
                </div>
              </div>
              <div className="border border-border-primary p-6 md:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 md:mb-8">
                  <div className="flex items-center gap-4">
                    <a href="#">
                      <h3 className="text-xl font-bold md:text-2xl">
                        Fire safety auditor
                      </h3>
                    </a>
                    <p className="bg-background-secondary px-2 py-1 text-sm font-semibold">
                      Engineering
                    </p>
                  </div>
                  <a
                    className="focus-visible:ring-border-primary inline-flex gap-3 items-center justify-center whitespace-nowrap ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-0 text-text-primary gap-2 p-0"
                    href="#"
                  >
                    Apply now
                    <RxChevronRight />
                  </a>
                </div>
                <p className="mb-5 md:mb-6">
                  Conduct fire safety audits and compliance assessments for
                  commercial facilities using Maharashtra Fire Services
                  protocols.
                </p>
                <div className="flex flex-wrap gap-y-3">
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <LuMapPin className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Hyderabad</span>
                  </div>
                  <div className="mr-6 flex items-center">
                    <div className="mr-3 flex-none">
                      <MdAccessTime className="flex size-6 flex-col items-center justify-center" />
                    </div>
                    <span className="md:text-md">Full-time</span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
