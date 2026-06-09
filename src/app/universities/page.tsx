import { Suspense } from "react";
import UniversitiesView from "./universities-view";
import { LoadingGrid } from "@/components/shared/loading-grid";

export default function UniversitiesPage() {
  return (
    <Suspense fallback={<div className="py-10"><LoadingGrid /></div>}>
      <UniversitiesView />
    </Suspense>
  );
}
