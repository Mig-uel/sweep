import CreateCaseForm from "@/components/CreateCaseForm";
import CaseList from "@/components/IncidentList";
import TitleWithBackButton from "@/components/TitleWithBackButton";
import AddCameraModal from "./AddCameraModal";
import { getDistricts } from "@/lib/supabase/db";
import { Suspense } from "react";

export default async function Cameras() {
  const districts = (await getDistricts()).map((d) => ({
    value: d.id,
    label: d.id,
  }));

  return (
    <div className="">
      <div className="flex items-center justify-between">
        <TitleWithBackButton title="Cameras" />
        <Suspense fallback={<div>Loading...</div>}>
          <AddCameraModal districts={districts} />
        </Suspense>
      </div>
      {/* <div className="my-4">
        <p className="text-xl font-semibold mb-4">Create Incident</p>

        <CreateCaseForm />
      </div> */}

      <div className="my-4">
        <p className="text-xl font-semibold mb-4">Open Incidents</p>
        <CaseList />
      </div>
    </div>
  );
}
