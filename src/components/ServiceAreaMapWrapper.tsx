"use client";

import dynamic from "next/dynamic";

const ServiceAreaMap = dynamic(() => import("@/components/ServiceAreaMap"), {
  ssr: false,
  loading: () => <div className="w-full h-96 md:h-[500px] bg-gray-100 animate-pulse rounded-2xl" />,
});

export default function ServiceAreaMapWrapper() {
  return <ServiceAreaMap />;
}
