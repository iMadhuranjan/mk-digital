"use client";

import { useState } from "react";
import { ServiceContactModal } from "@/src/components/ui/ServiceContactModal";
import { ServiceHero }     from "./service/ServiceHero";
import { ServiceAbout }    from "./service/ServiceAbout";
import { ServiceFeatures } from "./service/ServiceFeatures";
import { ServiceProcess }  from "./service/ServiceProcess";
import { ServicePricing }  from "./service/ServicePricing";
import { ServiceFaq }      from "./service/ServiceFaq";
import { ServiceCta }      from "./service/ServiceCta";
import type { ServicePageData } from "@/src/libs/getServicePage";
import type { SiteSettings }    from "@/src/libs/getGeneralSettings";
import type { HeroStat }        from "@/src/libs/getHero";

export function ServicePageClient({ page, settings, stats }: { page: ServicePageData; settings: SiteSettings; stats: HeroStat[] }) {
  const [modalOpen, setModalOpen]       = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");

  function openModal(plan = "") { setSelectedPlan(plan); setModalOpen(true); }

  return (
    <>
      <ServiceContactModal
        open={modalOpen} onClose={() => setModalOpen(false)}
        plan={selectedPlan} service={page.hero_heading}
        source={`service-${page.slug}`}
      />
      <ServiceHero     page={page} onQuote={() => openModal()} stats={stats} />
      <ServiceAbout    page={page} onQuote={() => openModal()} />
      <ServiceFeatures page={page} />
      <ServiceProcess  page={page} />
      <ServicePricing  page={page} onPlan={(plan) => openModal(plan)} />
      <ServiceFaq      page={page} />
      <ServiceCta      onQuote={() => openModal()} />
    </>
  );
}
