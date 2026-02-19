"use client";

import { Button, Input } from "@relume_io/relume-ui";
import React, { useState } from "react";
import {
  BiLogoFacebookCircle,
  BiLogoInstagram,
  BiLogoLinkedinSquare,
  BiLogoYoutube,
} from "react-icons/bi";
import { FaXTwitter } from "react-icons/fa6";
import Link from "next/link";

const useForm = () => {
  const [email, setEmail] = useState("");
  const handleSetEmail = (event) => {
    setEmail(event.target.value);
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log({ email });
  };
  return {
    email,
    handleSetEmail,
    handleSubmit,
  };
};

export function Footer5() {
  const formState = useForm();
  return (
    <footer id="relume" className="px-[5%] py-12 md:py-18 lg:py-20">
      <div className="container">
        <div className="rb-12 mb-12 block items-start justify-between md:mb-18 lg:mb-20 lg:flex">
          <div className="rb-6 mb-6 lg:mb-0">
            <h1 className="font-semibold md:text-md">Stay informed</h1>
            <p>Engineering insights delivered to your inbox</p>
          </div>
          <div className="max-w-md lg:min-w-[25rem]">
            <form
              className="mb-3 grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-[1fr_max-content] sm:gap-y-4 md:gap-4"
              onSubmit={formState.handleSubmit}
            >
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={formState.email}
                onChange={formState.handleSetEmail}
              />
              <Button title="Subscribe" variant="secondary" size="sm">
                Subscribe
              </Button>
            </form>
            <p className="text-xs">
              By subscribing you agree to our Privacy Policy
            </p>
          </div>
        </div>
        <div className="rb-12 mb-12 grid grid-cols-1 items-start gap-x-8 gap-y-10 sm:grid-cols-3 md:mb-18 md:gap-y-12 lg:mb-20 lg:grid-cols-6">
          <Link
            href="/"
            className="sm:col-start-1 sm:col-end-4 sm:row-start-1 sm:row-end-2 lg:col-start-auto lg:col-end-auto lg:row-start-auto lg:row-end-auto"
          >
            <img
              src="https://d22po4pjz3o32e.cloudfront.net/logo-image.svg"
              alt="Logo image"
            />
          </Link>
          <div className="flex flex-col items-start justify-start">
            <h2 className="mb-3 font-semibold md:mb-4">Solutions</h2>
            <ul>
              <li className="py-2 text-sm">
                <Link href="/turnkey-electrical-systems" className="flex items-center gap-3">
                  Electrical systems
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/elv-systems" className="flex items-center gap-3">
                  ELV systems
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/fire-fighting" className="flex items-center gap-3">
                  Fire fighting
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/fire-safety-audits" className="flex items-center gap-3">
                  Fire safety audits
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/electrical-energy-audits" className="flex items-center gap-3">
                  Electrical audits
                </Link>
              </li>
            </ul>
          </div>
          <div className="flex flex-col items-start justify-start">
            <h2 className="mb-3 font-semibold md:mb-4">Company</h2>
            <ul>
              <li className="py-2 text-sm">
                <Link href="/about-us" className="flex items-center gap-3">
                  About us
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/certifications" className="flex items-center gap-3">
                  Certifications
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/projects" className="flex items-center gap-3">
                  Projects
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/careers" className="flex items-center gap-3">
                  Careers
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/blog" className="flex items-center gap-3">
                  Blog
                </Link>
              </li>
            </ul>
          </div>
          <div className="flex flex-col items-start justify-start">
            <h2 className="mb-3 font-semibold md:mb-4">Services</h2>
            <ul>
              <li className="py-2 text-sm">
                <Link href="/hvac" className="flex items-center gap-3">
                  HVAC solutions
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/public-health-engineering" className="flex items-center gap-3">
                  Public health engineering
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/turnkey-interior-fitouts" className="flex items-center gap-3">
                  Interior fitouts
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/services" className="flex items-center gap-3">
                  Design-build solutions
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/amc-services" className="flex items-center gap-3">
                  AMC services
                </Link>
              </li>
            </ul>
          </div>
          <div className="flex flex-col items-start justify-start">
            <h2 className="mb-3 font-semibold md:mb-4">Offices</h2>
            <ul>
              <li className="py-2 text-sm">
                <Link href="/contact-us" className="flex items-center gap-3">
                  Navi Mumbai HQ
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/contact-us" className="flex items-center gap-3">
                  Pune branch
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/contact-us" className="flex items-center gap-3">
                  Hyderabad branch
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/contact-us" className="flex items-center gap-3">
                  Contact us
                </Link>
              </li>
              <li className="py-2 text-sm">
                <a href="mailto:info@tanviengineering.com" className="flex items-center gap-3">
                  Email us
                </a>
              </li>
            </ul>
          </div>
          <div className="flex flex-col items-start justify-start">
            <h2 className="mb-3 font-semibold md:mb-4">Company brochure</h2>
            <ul>
              <li className="py-2 text-sm">
                <Link href="/about-us" className="flex items-center gap-3">
                  Capability statement
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/services" className="flex items-center gap-3">
                  Service overview
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/projects" className="flex items-center gap-3">
                  Case studies
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/blog" className="flex items-center gap-3">
                  Technical resources
                </Link>
              </li>
              <li className="py-2 text-sm">
                <Link href="/certifications" className="flex items-center gap-3">
                  Industry standards
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="h-px w-full bg-black" />
        <div className="flex flex-col-reverse items-start pb-4 pt-6 text-sm md:justify-start md:pb-0 md:pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col-reverse items-start md:flex-row md:gap-6 lg:items-center">
            <div className="grid grid-flow-row grid-cols-[max-content] justify-center gap-y-4 md:grid-flow-col md:justify-center md:gap-x-6 md:gap-y-0 lg:text-left">
              <p className="mt-8 md:mt-0">
                © 2024 Tanvi Engineering. All rights reserved.
              </p>
            </div>
          </div>
          <div className="mb-8 flex items-center justify-center gap-3 lg:mb-0">
            <a href="#" aria-label="Facebook">
              <BiLogoFacebookCircle className="size-6" />
            </a>
            <a href="#" aria-label="Instagram">
              <BiLogoInstagram className="size-6" />
            </a>
            <a href="#" aria-label="Twitter">
              <FaXTwitter className="size-6 p-0.5" />
            </a>
            <a href="#" aria-label="LinkedIn">
              <BiLogoLinkedinSquare className="size-6" />
            </a>
            <a href="#" aria-label="YouTube">
              <BiLogoYoutube className="size-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
