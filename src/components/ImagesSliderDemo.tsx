"use client";
import { motion } from "motion/react";
import React from "react";
import { ImagesSlider } from "./ui/images-slider";
import { Button } from "./ui/button";
import { ArrowRightIcon } from "lucide-react";

export function ImagesSliderDemo() {
  const images = [
    "/hero_images/global.png",
    "/hero_images/office.png",
    "/hero_images/team.png",
    "/hero_images/work.png",
  ];
  return (
    <ImagesSlider className="h-[40rem]" images={images}>
      <motion.div
        initial={{
          opacity: 0,
          y: -80,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        className="z-50 flex flex-col justify-center items-center px-8 max-w-5xl mx-auto"
      >
        <motion.h1 className="[font-family:'Poppins',Helvetica] font-semibold text-white text-6xl md:text-5xl lg:text-6xl text-center tracking-[0] leading-tight mb-6">
          Software Development <br />
          and Consultancy
        </motion.h1>
        
        <motion.p className="[font-family:'Poppins',Helvetica] font-normal text-white text-lg md:text-xl lg:text-2xl text-center tracking-[0] leading-[normal] mb-8 max-w-[615px] mx-auto">
          We specialize in helping you build a team of expert developers,
          testers, and leaders. We are setup to deliver long term solutions,
          or scale to different needs quickly.
        </motion.p>

        <Button className="rounded-lg shadow-[0px_4px_22px_#0000001f] bg-[linear-gradient(90deg,rgba(255,153,0,1)_0%,rgba(242,203,0,1)_100%)] hover:opacity-90 [font-family:'Poppins',Helvetica] font-semibold text-white text-base px-6 py-4">
          Build a team
          <ArrowRightIcon className="ml-2 w-5 h-5" />
        </Button>
      </motion.div>
    </ImagesSlider>
  );
}
