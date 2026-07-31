"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import Image from "next/image";

export function HeroScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden pb-[500px] pt-[1000px]">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl font-semibold text-black dark:text-white">
              Built to Last, <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">
                Designed to Impress
              </span>
            </h1>
          </>
        }
      >
        <Image
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80"
          alt="Analytics Dashboard"
          height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover h-full object-left-top"
          draggable={false}
        />
      </ContainerScroll>
    </div>
  );
}

export function ServicesScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden pb-[500px] pt-[1000px]">
      <ContainerScroll
        titleComponent={
          <>
            <h2 className="text-3xl font-semibold text-black dark:text-white">
              Our Services
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-2">
              Comprehensive digital solutions for your business
            </p>
          </>
        }
      >
        <Image
          src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&q=80"
          alt="Team Collaboration"
          height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover h-full object-left-top"
          draggable={false}
        />
      </ContainerScroll>
    </div>
  );
}

export function ProjectsScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden pb-[500px] pt-[1000px]">
      <ContainerScroll
        titleComponent={
          <>
            <h2 className="text-3xl font-semibold text-black dark:text-white">
              Featured Projects
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-2">
              Delivering excellence, one project at a time
            </p>
          </>
        }
      >
        <Image
          src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1920&q=80"
          alt="Project Showcase"
          height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover h-full object-left-top"
          draggable={false}
        />
      </ContainerScroll>
    </div>
  );
}
