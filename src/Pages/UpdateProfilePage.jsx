export default function UpdateProfilePage() {
  return (
    <section className='grid grid-cols-1 lg:grid-cols-12 justify-center gap-8'>
      <form className='col-start-1 col-end-13 md:col-start-1 md:col-end-8 px-6 lg:px-8 py-5 lg:py-6.5 flex flex-col gap-5 rounded-[20px] border border-border-primary bg-bg-tertiary'>
        <div className='form-header'>
          <h2 className='title text-lg'>Filer Identity & Preferences</h2>
          <p className='description text-xs'>
            Used to pre-fill future complaint forms and verify status inquiries.
          </p>
        </div>
        <div className='flex items-center gap-4 pb-4 border-b border-border-primary'>
          <div className='w-18 h-18 flex justify-center items-center object-center object-cover rounded-full overflow-hidden text-[22px] font-semibold font-ibmPlexMono text-font-quinary bg-bg-quaternary border-2 border-border-tertiary'>
            FS
          </div>
          <div className='flex flex-col gap-1.25 items-start'>
            <p className='font-publicSans font-semibold text-font-primary text-[13px]'>
              Profile photo
            </p>
            <p className='text-[11px] font-normal font-publicSans text-font-tertiary'>
              JPG, PNG, or WebP. Square images work best.
            </p>
            <button className='mt-1 px-3.75 py-2 rounded-full border border-border-secondary bg-inherit text-xs font-publicSans font-semibold cursor-pointer'>
              Upload photo
            </button>
          </div>
        </div>
        <div className='input-container'>
          <label htmlFor='fullname-input' className='input-label'>
            <span className='eyebrow-heading'>Full Legal Name</span>
          </label>
          <div className='input-box'>
            <input
              id='fullname-input'
              className='input'
              type='text'
              value='Fahrul Septiana'
              placeholder='Enter your Fullname'
            />
          </div>
        </div>
        <div className='input-container'>
          <label htmlFor='email-input' className='input-label'>
            <span className='eyebrow-heading'>Primary Notification Email</span>
          </label>
          <div className='input-box'>
            <input
              id='email-input'
              className='input'
              type='email'
              value='fahrul@wargareport.id'
              placeholder='Enter your Email'
            />
          </div>
        </div>
        <div className='input-container'>
          <label htmlFor='tel-input' className='input-label'>
            <span className='eyebrow-heading'>SMS Contact Number </span>
          </label>
          <div className='input-box'>
            <input
              id='tel-input'
              className='input'
              type='tel'
              value='+62 812-9842-1054'
              placeholder='Enter your Phone Number'
            />
          </div>
        </div>
        <div className='input-container'>
          <label htmlFor='nik-input' className='input-label'>
            <span className='eyebrow-heading'>NIK</span>
          </label>
          <div className='input-box'>
            <input
              id='nik-input'
              className='input'
              type='text'
              value='3174051809900004'
              placeholder='Enter your NIK'
            />
          </div>
        </div>
        <button className='button button-primary w-fit cursor-pointer'>
          Save profile changes
        </button>
      </form>
    </section>
  );
}
