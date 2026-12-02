import { useParams } from "react-router";
import MainLayout from "../layouts/MainLayout";
import { useSelector } from "react-redux";

export default function ReportReceiptPage() {
  const { reportCode } = useParams();

  const reports = useSelector((state) => state.reports.reports);

  const reportData = reports.find((report) => report.reportCode === reportCode);

  if (!reportData) return;

  const { reportTitle, relevantOfficer, address, reportDate } = reportData;

  const date = new Date(reportDate).toLocaleTimeString("en-US", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <MainLayout>
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 justify-center lg:justify-start'>
        <section className='receipt-card'>
          <div className='notes-receipt-box'>
            <span className='tag submitted-tag'>
              <img src='/assets/icon/time-icon.svg' alt='submitted-icon' />
              Submitted
            </span>
            <span>Logged {date}</span>
          </div>
          <div className='receipt-code-box'>
            <span className='eyebrow-heading text-[13px]'>
              Official Tracking Reference
            </span>
            <div>
              <h1>{reportCode}</h1>
              <button>
                <img src='/assets/icon/copy-icon.svg' alt='copy-icon' />
              </button>
            </div>
          </div>
          <div className='dashed-box'>
            <h2>{reportTitle}</h2>
            <p>
              {relevantOfficer} · {address}
            </p>
          </div>
          <ol className='receipt-guidance list-decimal'>
            <h3 className='tilte'>What happens next</h3>
            <li>
              Your report is awaiting evidence verification. Proposed bureau:
              <span> {relevantOfficer}</span>
            </li>
            <li>
              A duty inspector will assess site urgency within the target
              <span> 48-hour SLA window once routed.</span>
            </li>
            <li>
              Status transitions and official statements will appear directly on
              your tracking page.
            </li>
          </ol>
          <div>
            <button className='button button-primary'>
              Track report status
              <img
                src='/assets/icon/arrow-right-white.svg'
                alt='arrow-right-white'
              />
            </button>
            <button className='button button-secondary'>
              <img src='/assets/icon/print-icon.svg' alt='arrow-right-white' />
              Print receipt
            </button>
            <button className='button button-secondary'>Back to feed</button>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
