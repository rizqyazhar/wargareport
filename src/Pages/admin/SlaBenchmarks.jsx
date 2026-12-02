export default function SlaBenchmarks() {
  return (
    <div className='flex flex-col gap-7.5'>
      <div className='flex flex-col lg:flex-row justify-start items-start lg:justify-between gap-3 lg:gap-0'>
        <span className='eyebrow-heading text-[13px] tracking-wider text-font-tertiary'>
          Statutory resolution windows
        </span>
        <button
          type='button'
          className='cursor-pointer text-xs font-ibmPlexMono font-normal text-[11px] lg:text-[13px] text-bg-primary text-nowrap'>
          Enforced across all wards
        </button>
      </div>
      <div className='w-full rounded-2xl overflow-x-auto lg:overflow-x-none lg:overflow-y-auto outline outline-border-primary bg-bg-tertiary'>
        <table className='w-full table table-auto border-collapse text-left'>
          <thead className='bg-bg-closed font-medium text-[10px] text-font-secondary font-ibmPlexMono border-b border-border-primary'>
            <tr className='text-nowrap *:p-2.5 *:lg:p-3'>
              <th scope='col'>Service Domain</th>
              <th scope='col'>Responsible Bureau</th>
              <th scope='col'>Target SLA</th>
              <th scope='col'>Escalation Threshold</th>
              <th scope='col'>Status</th>
            </tr>
          </thead>
          <tbody className='*:border-t *:border-border-primary'>
            <tr className='*:px-3 *:py-3.75'>
              <th
                scope='row'
                className='font-publicSans font-semibold text-xs text-font-primary text-nowrap'>
                Roads & Transit
              </th>
              <td className='font-publicSans font-normal text-xs text-font-secondary text-nowrap'>
                Dinas Bina Marga DKI Jakarta (Roads & Sidewalks)
              </td>
              <td className='font-ibmPlexMono font-semibold text-[11px] lg:text-[13px] text-bg-primary text-nowrap'>
                48 hours
              </td>
              <td className='font-ibmPlexMono font-normal text-[11px] lg:text-[13px] text-font-tertiary text-nowrap'>
                +12h (Warning)
              </td>
              <td>
                <span className='px-3 py-1.5 bg-bg-resolved border border-border-resolved rounded-full font-ibmPlexMono text-[10px] font-normal text-font-resolved uppercase'>
                  Active
                </span>
              </td>
            </tr>
            <tr className='*:px-3 *:py-3.75'>
              <th
                scope='row'
                className='font-publicSans font-semibold text-xs text-font-primary text-nowrap'>
                Water & Sewage
              </th>
              <td className='font-publicSans font-normal text-xs text-font-secondary text-nowrap'>
                Perumda PAM JAYA (Clean Drinking Water)
              </td>
              <td className='font-ibmPlexMono font-semibold text-[11px] lg:text-[13px] text-bg-primary text-nowrap'>
                24 hours
              </td>
              <td className='font-ibmPlexMono font-normal text-[11px] lg:text-[13px] text-font-tertiary text-nowrap'>
                +6h (Warning)
              </td>
              <td>
                <span className='px-3 py-1.5 bg-bg-resolved border border-border-resolved rounded-full font-ibmPlexMono text-[10px] font-normal text-font-resolved uppercase'>
                  Active
                </span>
              </td>
            </tr>
            <tr className='*:px-3 *:py-3.75'>
              <th
                scope='row'
                className='font-publicSans font-semibold text-xs text-font-primary text-nowrap'>
                Street Lighting
              </th>
              <td className='font-publicSans font-normal text-xs text-font-secondary text-nowrap'>
                Dinas Perhubungan DKI Jakarta (PJU & Traffic)
              </td>
              <td className='font-ibmPlexMono font-semibold text-[11px] lg:text-[13px] text-bg-primary text-nowrap'>
                72 hours
              </td>
              <td className='font-ibmPlexMono font-normal text-[11px] lg:text-[13px] text-font-tertiary text-nowrap'>
                +18h (Warning)
              </td>
              <td>
                <span className='px-3 py-1.5 bg-bg-resolved border border-border-resolved rounded-full font-ibmPlexMono text-[10px] font-normal text-font-resolved uppercase'>
                  Active
                </span>
              </td>
            </tr>
            <tr className='*:px-3 *:py-3.75'>
              <th
                scope='row'
                className='font-publicSans font-semibold text-xs text-font-primary text-nowrap'>
                Sanitation & Waste
              </th>
              <td className='font-publicSans font-normal text-xs text-font-secondary text-nowrap'>
                Dinas Lingkungan Hidup DKI Jakarta (Waste & Rivers)
              </td>
              <td className='font-ibmPlexMono font-semibold text-[11px] lg:text-[13px] text-bg-primary text-nowrap'>
                36 hours
              </td>
              <td className='font-ibmPlexMono font-normal text-[11px] lg:text-[13px] text-font-tertiary text-nowrap'>
                +9h (Warning)
              </td>
              <td>
                <span className='px-3 py-1.5 bg-bg-resolved border border-border-resolved rounded-full font-ibmPlexMono text-[10px] font-normal text-font-resolved uppercase'>
                  Active
                </span>
              </td>
            </tr>
            <tr className='*:px-3 *:py-3.75'>
              <th
                scope='row'
                className='font-publicSans font-semibold text-xs text-font-primary text-nowrap'>
                Public Parks & Trees
              </th>
              <td className='font-publicSans font-normal text-xs text-font-secondary text-nowrap'>
                Dinas Pertamanan dan Hutan Kota DKI Jakarta
              </td>
              <td className='font-ibmPlexMono font-semibold text-[11px] lg:text-[13px] text-bg-primary text-nowrap'>
                48 hours
              </td>
              <td className='font-ibmPlexMono font-normal text-[11px] lg:text-[13px] text-font-tertiary text-nowrap'>
                +12h (Warning)
              </td>
              <td>
                <span className='px-3 py-1.5 bg-bg-resolved border border-border-resolved rounded-full font-ibmPlexMono text-[10px] font-normal text-font-resolved uppercase'>
                  Active
                </span>
              </td>
            </tr>
            <tr className='*:px-3 *:py-3.75'>
              <th
                scope='row'
                className='font-publicSans font-semibold text-xs text-font-primary text-nowrap'>
                Noise & Disturbance
              </th>
              <td className='font-publicSans font-normal text-xs text-font-secondary text-nowrap'>
                Satpol PP Provinsi DKI Jakarta (Public Order)
              </td>
              <td className='font-ibmPlexMono font-semibold text-[11px] lg:text-[13px] text-bg-primary text-nowrap'>
                48 hours
              </td>
              <td className='font-ibmPlexMono font-normal text-[11px] lg:text-[13px] text-font-tertiary text-nowrap'>
                +12h (Warning)
              </td>
              <td>
                <span className='px-3 py-1.5 bg-bg-resolved border border-border-resolved rounded-full font-ibmPlexMono text-[10px] font-normal text-font-resolved uppercase'>
                  Active
                </span>
              </td>
            </tr>
            <tr className='*:px-3 *:py-3.75'>
              <th
                scope='row'
                className='font-publicSans font-semibold text-xs text-font-primary text-nowrap'>
                Building & Zoning
              </th>
              <td className='font-publicSans font-normal text-xs text-font-secondary text-nowrap'>
                Dinas Cipta Karya, Tata Ruang & Pertanahan (Citata)
              </td>
              <td className='font-ibmPlexMono font-semibold text-[11px] lg:text-[13px] text-bg-primary text-nowrap'>
                72 hours
              </td>
              <td className='font-ibmPlexMono font-normal text-[11px] lg:text-[13px] text-font-tertiary text-nowrap'>
                +18h (Warning)
              </td>
              <td>
                <span className='px-3 py-1.5 bg-bg-resolved border border-border-resolved rounded-full font-ibmPlexMono text-[10px] font-normal text-font-resolved uppercase'>
                  Active
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
