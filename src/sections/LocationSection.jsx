import React from 'react';
import { AtSign, Clock, MapPin, Navigation, Phone } from 'lucide-react';
import WhatsAppButton from '../components/WhatsAppButton';
import { siteInfo } from '../data/site';
import { LineReveal, Rise, Unveil } from '../components/Reveal';

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteInfo.mapQuery)}`;
const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(siteInfo.mapQuery)}&output=embed`;

const LocationSection = ({ detailed = false }) => {
  const schedulingNote = detailed
    ? 'Para confirmar disponibilidade e combinar o melhor horário, fale diretamente pelo WhatsApp antes de se deslocar até a clínica.'
    : 'Atendimento mediante agendamento. Para confirmar disponibilidade e combinar o melhor horário, fale diretamente pelo WhatsApp antes de se deslocar até a clínica.';

  return (
    <section id="localizacao" className="bg-[#FBF9F6] px-6 py-24 text-black md:px-12 md:py-36">
      <div className="mx-auto grid w-full max-w-[1400px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
        <Rise
          className="flex flex-col justify-center"
        >
          <span className="mb-4 block text-[10px] font-semibold uppercase tracking-[0.24em] text-neutral-400">
            Localização
          </span>
          <LineReveal
            as="h2"
            text="Atendimento no Terrace Business Center, em Três Lagoas."
            className="block max-w-2xl text-4xl font-light leading-[1.05] tracking-tight text-neutral-950 md:text-6xl"
          />
          <p className="mt-6 max-w-xl text-sm font-light leading-relaxed text-neutral-500 md:text-base">
            A clínica recebe pacientes para avaliação odontológica, estética dental,
            reabilitação oral, bruxismo e implantes em uma localização de fácil
            acesso no Centro.
          </p>

          <dl className="mt-9 border-y border-neutral-200">
            <div className="grid gap-3 border-b border-neutral-200 py-5 sm:grid-cols-[120px_1fr] sm:gap-6">
              <dt className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-900">
                <MapPin className="h-4 w-4 text-[#5700B0]" aria-hidden="true" />
                Endereço
              </dt>
              <dd className="text-sm font-light leading-relaxed text-neutral-500">
                {siteInfo.addressLine}
                <span className="mt-1 block font-medium text-neutral-900">
                  {siteInfo.addressDetail}
                </span>
              </dd>
            </div>

            <div className="grid gap-3 border-b border-neutral-200 py-5 sm:grid-cols-[120px_1fr] sm:gap-6">
              <dt className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-900">
                <Clock className="h-4 w-4 text-[#5700B0]" aria-hidden="true" />
                Horários
              </dt>
              <dd className="space-y-1 text-sm font-light leading-relaxed text-neutral-500">
                {siteInfo.hours.map((hour) => (
                  <p key={hour}>{hour}</p>
                ))}
              </dd>
            </div>

            <div className="grid gap-3 py-5 sm:grid-cols-[120px_1fr] sm:gap-6">
              <dt className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-900">
                <Phone className="h-4 w-4 text-[#5700B0]" aria-hidden="true" />
                Telefone
              </dt>
              <dd className="text-sm font-light leading-relaxed text-neutral-500">
                Fale pelo WhatsApp para agendar sua avaliação ou tirar dúvidas iniciais.
                <span className="mt-1 block font-medium text-neutral-900">
                  {siteInfo.phoneDisplay}
                </span>
              </dd>
            </div>
          </dl>

          <p className="mt-6 max-w-xl text-sm font-light leading-relaxed text-neutral-600">
            {schedulingNote}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton
              variant="purple"
              message="Olá, Dra. Amanda! Gostaria de agendar uma avaliação no Terrace Business Center em Três Lagoas."
            >
              Agendar pelo WhatsApp
            </WhatsAppButton>
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-black/15 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-black transition-colors duration-500 hover:border-[#5700B0] hover:text-[#5700B0]"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Ver no mapa
            </a>
          </div>

          <a
            href={siteInfo.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 transition-colors duration-300 hover:text-[#5700B0]"
          >
            <AtSign className="h-4 w-4" aria-hidden="true" />
            Instagram
          </a>
        </Rise>

        <Unveil
          from="right"
          className="map-frame min-h-[360px] overflow-hidden bg-neutral-200 md:min-h-[560px]"
        >
          <iframe
            title="Mapa da clínica odontológica em Três Lagoas"
            src={mapEmbedUrl}
            className="h-full min-h-[360px] w-full border-0 md:min-h-[560px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Unveil>
      </div>
    </section>
  );
};

export default LocationSection;

