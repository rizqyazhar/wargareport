export default function PrivacyDataPage() {
  return (
    <section className='grid grid-cols-1 lg:grid-cols-12 justify-center gap-8'>
      <form className='lg:col-start-1 lg:col-end-8 px-6 lg:px-8 py-5 lg:py-6.5 flex flex-col gap-5 rounded-[20px] border border-border-primary bg-bg-tertiary'>
        <div className='form-header'>
          <h2 className='title text-lg'>Privacy Rights & Data Portability</h2>
          <p className='description text-xs'>
            Review personal records retained under municipal open data laws.
          </p>
        </div>
        <div>
          <p className='text-[13px] font-normal text-font-secondary font-publicSans'>
            Under Indonesian Law No. 27/2022 on Personal Data Protection (UU
            PDP) and Law No. 14/2008 on Public Information Openness (UU KIP),
            personal citizen identifiers are strictly segregated from public
            registers.
          </p>
        </div>
        <div className='flex flex-col gap-1.25 md:gap-2 px-2.75 py-3.5 md:px-4.5 md:py-4.5 rounded-2xl bg-bg-closed border border-dashed border-border-secondary archive-download'>
          <p className='font-publicSans'>Download your case archive</p>
          <p>
            Export all submitted complaints, attached media metadata, and
            officer replies as standard JSON.
          </p>
          <button className='px-3.75 py-2.5 flex items-center gap-1.75 rounded-full w-fit bg-bg-tertiary border border-border-secondary font-publicSans text-xs font-semibold cursor-pointer'>
            <div className='download-icon'></div>
            Download JSON archive
          </button>
        </div>
      </form>
    </section>
  );
}
