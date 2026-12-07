import type { Metadata } from "next";
import {
  ServiceLandingView,
  landingMetadata,
  landingStaticParams,
  type LandingParams,
} from "@/components/landing/ServiceLandingView";

export const dynamicParams = false;

export function generateStaticParams() {
  return landingStaticParams("bolgeler");
}

export function generateMetadata({
  params,
}: {
  params: Promise<LandingParams>;
}): Promise<Metadata> {
  return landingMetadata(params, "bolgeler");
}

export default function AreaLandingPage({
  params,
}: {
  params: Promise<LandingParams>;
}) {
  return <ServiceLandingView params={params} base="bolgeler" />;
}
