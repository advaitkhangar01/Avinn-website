"use client";

import { REGIONAL_PRICES } from "@/data/regionalPricing";
import { usePricing } from "@/components/PricingProvider";

export default function PricingSelector() {
  const pricing = usePricing();

  return (
    <section className="regional-price-card" aria-labelledby="regional-pricing-title">
      <div className="regional-price-copy">
        <div className="regional-price-eyebrow">ONE-TIME PURCHASE</div>
        <h2 id="regional-pricing-title">{pricing.priceText}</h2>
        <p>{pricing.configured ? "One-time purchase. Applicable taxes will be itemized before checkout is enabled." : `One-time purchase · ${pricing.currency} price awaits approval.`}</p>
      </div>
      <div className="regional-price-controls">
        <label htmlFor="pricing-region">Country or pricing region</label>
        <select id="pricing-region" value={pricing.regionId} onChange={(event) => pricing.setRegionId(event.target.value as typeof pricing.regionId)}>
          {REGIONAL_PRICES.map((region) => (
            <option key={region.id} value={region.id}>{region.label} · {region.currency}{region.amountMinor === null ? " · price pending" : ""}</option>
          ))}
        </select>
        <span className="regional-price-footnote">Country is inferred from hosting-edge data when configured. VPNs may affect it; you can change this selection. {pricing.configured ? "Final tax treatment is not yet confirmed." : "International checkout remains disabled until the regional price is approved."}</span>
      </div>
    </section>
  );
}
