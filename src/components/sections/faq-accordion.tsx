"use client";

import React, { useState } from "react";
import { Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItem {
  question: string;
  answer: React.ReactNode;
}

const faqData: FAQItem[] = [
  {
    question: "What is the Maggie app?",
    answer: (
      <p>
        Maggie is a free app designed by mums, for mums. It helps you discover
        free activities happening near you — from parks and natures trails to
        storyline sessions and community events — to make parenting a little
        easer and a lot more fun.
      </p>
    ),
  },
  {
    question: "Who is the app for?",
    answer: (
      <p>
        Maggie is made for mums (and carers… we see you dads, grandparents,
        nannies, aunts, uncles) with babies, toddlers, or young kids who are
        looking for things to do without the mental load. Whether you&apos;re
        home with your first baby or wrangling a tribe, Maggie is here to help
        you create moments that matter.
      </p>
    ),
  },
  {
    question: "Is the app really free?",
    answer: (
      <p>
        Yes! Maggie is completely free to use. We believe every mum deserves
        easy access to fun, no cost activities without spending hours scrolling
        or planning.
      </p>
    ),
  },
  {
    question: "What kind of activities will I find on Maggie?",
    answer: (
      <div className="space-y-4">
        <p>You&apos;ll find a mix of local, free activities such as:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Library storytimes rhymetimes, etc.</li>
          <li>Playgrounds and parks</li>
          <li>
            Other community sessions eg: ESL, hard for hearing, etc.
          </li>
        </ul>
        <p>
          As the app grows we will adding more kid-friendly events and venues so
          keep an eye out!
        </p>
      </div>
    ),
  },
  {
    question: "Is Maggie available across all of Australia?",
    answer: (
      <div className="space-y-4">
        <p>
          We&apos;re starting with cities and expanding quickly based on where the
          most mums are located. If we&apos;re not in your area yet, hang tight —
          we&apos;re coming!
        </p>
        <p>
          To get us there in a jiffy complete our{" "}
          <a href="/contact" className="underline font-bold decoration-2">
            contact form
          </a>{" "}
          and let us know where you&apos;re located.
        </p>
      </div>
    ),
  },
  {
    question: "Do I have to create an account to use it?",
    answer: (
      <p>
        Yes you do but it’s a good thing as creating an account lets you save
        favourites, get personalised suggestions, and access more features as we
        grow.
      </p>
    ),
  },
  {
    question: "Can I suggest an activity to add?",
    answer: (
      <p>
        Yes please! Maggie is built on community. If you know of a great local
        event or hidden gem, you can easily submit it through the app or{" "}
        <a href="/" className="underline font-bold decoration-2">
          via this form
        </a>{" "}
        - we love mums helping mums.
      </p>
    ),
  },
  {
    question: "How do I stay in the loop with updates?",
    answer: (
      <p>
        Follow us on{" "}
        <a
          href="https://www.instagram.com/the.maggie.app/"
          className="underline font-bold decoration-2"
        >
          Instagram
        </a>
        , or subscribe in the app to hear about new features, launches in your
        area, and parenting inspo.
      </p>
    ),
  },
  {
    question: "Who’s behind Maggie?",
    answer: (
      <p>
        We’re two Aussie mums on a mission to make mumming easier. Between nap
        schedules and snack breaks, we built Maggie to take some of the mental
        load off your plate and help you enjoy more special moments with your
        little ones.
      </p>
    ),
  },
];

const AccordionItem = ({
  item,
  isOpen,
  onClick,
}: {
  item: FAQItem;
  isOpen: boolean;
  onClick: () => void;
}) => {
  return (
    <div className="border-b border-forest/20 last:border-0">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-6 text-left transition-colors duration-200 group"
      >
        <h2 className="text-[20px] md:text-[24px] lg:text-[28px] font-display font-extrabold leading-tight text-forest mr-4">
          {item.question}
        </h2>
        <div
          className={cn(
            "flex-shrink-0 w-10 h-10 rounded-full border-2 border-forest flex items-center justify-center transition-all duration-300",
            isOpen ? "bg-forest text-cream rotate-90" : "bg-transparent text-forest"
          )}
        >
          {isOpen ? (
            <X className="w-6 h-6 stroke-[3]" />
          ) : (
            <Plus className="w-6 h-6 stroke-[3]" />
          )}
        </div>
      </button>
      <div
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr] opacity-100 pb-8" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="text-[16px] md:text-[18px] leading-relaxed text-forest font-medium pr-12">
            {item.answer}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-mint py-20 px-6">
      <div className="max-w-[1200px] mx-auto text-center mb-16">
        <h1 className="font-display text-[60px] md:text-[100px] font-black uppercase text-forest tracking-[-0.04em] leading-[0.85]">
          OUR FAQS
        </h1>
      </div>

      <div className="max-w-[840px] mx-auto bg-cream border-2 border-forest rounded-[40px] p-8 md:p-12 lg:p-16 shadow-[2px_2px_0px_rgba(4,80,65,1)]">
        <div className="flex flex-col">
          {faqData.map((item, index) => (
            <AccordionItem
              key={index}
              item={item}
              isOpen={openIndex === index}
              onClick={() => toggleAccordion(index)}
            />
          ))}
        </div>
      </div>

      <style jsx global>{`
        @font-face {
          font-family: 'More Sugar';
          src: url('https://fonts.cdnfonts.com/s/72225/MoreSugar-Black.woff') format('woff');
          font-weight: 900;
          font-style: normal;
        }
        @font-face {
          font-family: 'More Sugar';
          src: url('https://fonts.cdnfonts.com/s/72225/MoreSugar-Regular.woff') format('woff');
          font-weight: 400;
          font-style: normal;
        }
        h1, h2 {
          font-family: 'More Sugar', 'Inter', sans-serif !important;
        }
      `}</style>
    </section>
  );
}