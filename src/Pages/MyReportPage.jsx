export default function MyReportPage() {
  return (
    <section className='flex flex-col gap-8 pt-1'>
      <div className='flex justify-between items-center'>
        <span className='eyebrow-heading text-[11px]'>
          Your tracked records (2)
        </span>
        <button className='button button-primary'>+ File new complaint</button>
      </div>
      <div className='w-full rounded-2xl overflow-x-auto lg:overflow-x-none lg:overflow-y-auto outline outline-border-primary bg-bg-tertiary'>
        <table className='w-full table table-auto border-collapse text-left'>
          <thead className='bg-bg-closed font-medium text-[10px] text-font-secondary font-ibmPlexMono border-b border-border-primary'>
            <tr className='text-nowrap *:p-2.5 *:lg:p-3'>
              <th scope='col'>Case ID</th>
              <th scope='col'>Title / Location</th>
              <th scope='col'>Agency</th>
              <th scope='col'>Status</th>
              <th scope='col'>SLA Target</th>
              <th scope='col'>Last Update</th>
            </tr>
          </thead>
          <tbody className='*:border-t *:border-border-primary'>
            <tr className='*:px-3 *:py-3.75'>
              <th
                scope='row'
                className='font-semibold text-sm text-bg-primary font-ibmPlexMono text-nowrap'>
                CMP-2026-9472
              </th>
              <td>
                <div className='flex flex-col gap-1 text-sm font-publicSans w-90'>
                  <span className='font-semibold text-font-primary truncate'>
                    Pohon tumbang di depan Kebun Binatang samping Kampus ITB
                  </span>
                  <span className='font-medium text-font-tertiary truncate'>
                    Jl. Tamansari depan Kebun Binatang
                  </span>
                </div>
              </td>
              <td className='font-semibold text-xs font-publicSans text-font-secondary'>
                Dinas Pertamanan dan Hutan Kota Bandung
              </td>
              <td>
                <span className='tag submitted-tag'>
                  <img
                    src='/src/assets/icon/time-icon.svg'
                    alt='submitted-icon'
                  />
                  Submitted
                </span>
              </td>
              <td className='font-ibmPlexMono font-normal text-xs text-font-secondary text-nowrap'>
                <span>
                  <span>Awaiting verification</span>
                </span>
              </td>
              <td className='font-ibmPlexMono text-[13px] text-font-tertiary'>
                Oct 30
              </td>
            </tr>
            <tr className='*:px-3 *:py-3.75'>
              <th
                scope='row'
                className='font-semibold text-sm text-bg-primary font-ibmPlexMono text-nowrap'>
                CMP-2026-8841
              </th>
              <td>
                <div className='flex flex-col gap-1 text-sm font-publicSans w-90'>
                  <span className='font-semibold text-font-primary truncate'>
                    PAM clean drinking water pipeline burst flooding sidewalk in
                    front of Cipete Raya MRT
                  </span>
                  <span className='font-medium text-font-tertiary truncate'>
                    Jl. Fatmawati Raya No. 42 (depan Stasiun MRT Cipete Raya)
                  </span>
                </div>
              </td>
              <td className='font-semibold text-xs font-publicSans text-font-secondary'>
                Perumda PAM JAYA (Clean Drinking Water)
              </td>
              <td>
                <span className='tag inreview-tag'>
                  <img
                    src='/src/assets/icon/search-icon.svg'
                    alt='inreview-icon'
                  />
                  In review
                </span>
              </td>
              <td className='font-ibmPlexMono font-normal text-xs text-font-secondary text-nowrap'>
                <span className='flex items-center gap-1.5'>
                  <svg
                    className='w-4 h-4'
                    xmlns='http://www.w3.org/2000/svg'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'>
                    <path d='m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3' />
                    <path d='M12 9v4' />
                    <path d='M12 17h.01' />
                  </svg>
                  <span>Breached by 64h 2m</span>
                </span>
              </td>
              <td className='font-ibmPlexMono text-[13px] text-font-tertiary'>
                Oct 29
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
