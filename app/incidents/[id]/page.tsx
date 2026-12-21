import ImageGallery from "@/components/ImageGallery";
import IncidentAndCaseLabel from "@/components/IncidentAndCaseLabel";
import TitleWithBackButton from "@/components/TitleWithBackButton";
import { Button } from "@/components/ui/button";
import { Pen } from "lucide-react";

export default async function CasePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const caseId = (await params).id;

  return (
    <>
      <div className="flex items-center justify-between">
        <TitleWithBackButton title={`Incident #${caseId}`} />
        <div className="flex items-center gap-2">
          <Button variant={"outline"} size={"icon"}>
            <Pen />
          </Button>
          <Button className="bg-emerald-700 text-white hover:bg-emerald-800">
            Download Files
          </Button>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-8 gap-6">
        {/* Left side panel */}
        <div className="col-span-5 flex flex-col gap-6">
          {/* Temporary hard-coded images */}
          <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <IncidentAndCaseLabel text="Evidence & Footage" />

            <ImageGallery
              images={["/illegal-dumping-1.jpg", "/illegal-dumping-2.jpg"]}
              alt={`Case #${caseId} Images`}
            />
          </div>

          {/* Description Section */}
          <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <IncidentAndCaseLabel text="Description" />
            <p className="text-muted-foreground">
              Approx. 10 CYD of debris dumped in the street.
            </p>
          </div>

          {/* Description Section */}
          {/* Audit Trail Section */}
          <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <IncidentAndCaseLabel text="Activity" />
            <div className="flex flex-col gap-4">
              <div className="flex justify-between gap-4">
                <p className="text-slate-500">Created By</p>
                <p className="text-slate-900">Miguel Castillo</p>
              </div>
              <div className="flex justify-between gap-4">
                <p className="text-slate-500">Created At</p>
                <p className="text-slate-900">12/18/2026, 11:02 AM</p>
              </div>
              <div className="flex justify-between gap-4">
                <p className="text-slate-500">Last Updated By</p>
                <p className="text-slate-900">Steven Stroble</p>
              </div>
              <div className="flex justify-between gap-4">
                <p className="text-slate-500">Last Updated At</p>
                <p className="text-slate-900">12/18/2026, 12:05 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right side panel */}
        <div className="col-span-3 flex flex-col gap-6">
          {/* Incident & Camera Section */}
          <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <IncidentAndCaseLabel text="Incident & Camera" />
            <div className="flex flex-col gap-4">
              <div className="flex justify-between gap-4">
                <p className="text-muted-foreground">District</p>
                <p>BX01</p>
              </div>
              <div className="flex justify-between gap-4">
                <p className="text-muted-foreground">Camera</p>
                <p>DSNY-BX01-001</p>
              </div>
              <div className="flex justify-between gap-4">
                <p className="text-muted-foreground">Date of Incident</p>
                <p>10/15/2025</p>
              </div>
              <div className="flex justify-between gap-4">
                <p className="text-muted-foreground">Time of Incident</p>
                <p>10:30 AM</p>
              </div>
              <div className="flex justify-between gap-4">
                <p className="text-muted-foreground">Location</p>
                <p className="text-right">
                  W/S of Main St btw 123rd & 124th St
                </p>
              </div>
            </div>
          </div>

          {/* Vehicle Info Section */}
          <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <IncidentAndCaseLabel text="Vehicle Info" />
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4">
                <p className="text-muted-foreground">License Plate</p>
                <p className="font-jetbrains-mono border border-border p-2 rounded bg-background text-foreground font-semibold text-lg tracking-wider uppercase whitespace-nowrap">
                  ABC123
                </p>
              </div>
              <div className="flex justify-between gap-4">
                <p className="text-muted-foreground">Plate Type</p>
                <p>Commercial</p>
              </div>
              <div className="flex justify-between gap-4">
                <p className="text-muted-foreground">Plate State</p>
                <p>NY</p>
              </div>
            </div>
          </div>

          {/* Dumping Details Section */}
          <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <IncidentAndCaseLabel text="Dumping Details" />
            <div className="flex flex-col gap-4">
              <div className="flex justify-between gap-4">
                <p className="text-muted-foreground">CYD Amount</p>
                <p>10 CYD</p>
              </div>
              <div className="flex justify-between gap-4">
                <p className="text-muted-foreground">Severity</p>
                <p>High</p>
              </div>
            </div>
          </div>

          {/* Council Member Section */}
          <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <IncidentAndCaseLabel text="Council Member" />
            <div className="flex flex-col gap-4">
              <div className="flex justify-between gap-4">
                <p className="text-muted-foreground">Council Member</p>
                <p>John Doe</p>
              </div>
              <div className="flex justify-between gap-4">
                <p className="text-muted-foreground">Council District</p>
                <p>10</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
