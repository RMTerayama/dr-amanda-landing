import React from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import WhatsAppButton from '../components/WhatsAppButton';
import { faqItems } from '../data/site';
import { LineReveal, Rise } from '../components/Reveal';


const FaqSection = () => {
  return (
    <section id="duvidas" className="bg-[#F6F0E9] px-6 py-24 text-black md:px-12 md:py-36">
      <div className="mx-auto grid w-full max-w-[1400px] gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <Rise className="lg:sticky lg:top-32"
        >
          <span className="mb-5 block text-[10px] font-semibold uppercase tracking-[0.24em] text-neutral-400">
            Dúvidas frequentes
          </span>
          <LineReveal
            as="h2"
            text="Respostas para decidir com mais segurança."
            className="block max-w-3xl text-4xl font-light leading-[1.05] tracking-tight text-neutral-950 md:text-6xl"
          />
          <p className="mt-6 max-w-xl text-sm font-light leading-relaxed text-neutral-500 md:text-base">
            A primeira consulta serve para transformar dúvidas soltas em um plano
            claro. Estes pontos ajudam você a entender quando vale falar pelo
            WhatsApp e o que esperar da avaliação.
          </p>
          <WhatsAppButton
            className="mt-8"
            variant="purple"
            icon="message"
            message="Olá, Dra. Amanda! Tenho uma dúvida antes de agendar minha avaliação odontológica."
          >
            Tirar dúvida no WhatsApp
          </WhatsAppButton>
        </Rise>

        <div className="border-t border-neutral-300/70">
          {faqItems.map((item, index) => (
            <Rise as="details"
              key={item.question}
              className="faq-item group border-b border-neutral-300/70 py-7 transition-colors duration-500 open:border-[#5700B0]/35"
            >
              <summary className="grid cursor-pointer list-none grid-cols-[auto_1fr_auto] items-center gap-4">
                <span className="font-serif text-2xl italic leading-none text-[#5700B0]/45 md:text-3xl">
                  0{index + 1}
                </span>
                <h3 className="flex-grow text-base font-medium leading-snug tracking-tight text-neutral-950 md:text-lg">
                  {item.question}
                </h3>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-neutral-400 transition-transform duration-300 group-open:rotate-180 group-open:text-[#5700B0]"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-5 max-w-3xl pl-12 text-sm font-light leading-relaxed text-neutral-500 md:pl-16 md:text-base">
                {item.answer}
              </p>
            </Rise>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 flex w-full max-w-[1400px] items-center gap-3 border-t border-neutral-300/70 pt-6 text-sm font-light leading-relaxed text-neutral-500">
        <MessageCircle className="h-5 w-5 shrink-0 text-[#5700B0]" aria-hidden="true" />
        <p>
          Para casos com dor, dente quebrado, bruxismo intenso ou dúvida sobre
          urgência, envie uma mensagem e explique o que está sentindo.
        </p>
      </div>
    </section>
  );
};

export default FaqSection;
