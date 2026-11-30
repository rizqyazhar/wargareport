export default function NotificationPreferencePage() {
  return (
    <section className='grid grid-cols-1 lg:grid-cols-12 justify-center gap-8'>
      <form className='lg:col-start-1 lg:col-end-8 px-6 lg:px-8 py-5 lg:py-6.5 flex flex-col gap-5 rounded-[20px] border border-border-primary bg-bg-tertiary'>
        <div className='form-header'>
          <h2 className='title text-lg'>Dispatch Notification Preferences</h2>
          <p className='description text-xs'>
            Control when municipal bureaus may send automated status alerts.
          </p>
        </div>
        <div className='flex flex-col gap-4'>
          <label
            htmlFor='email-status-transitions'
            className='flex items-start gap-3.25'>
            <input
              type='checkbox'
              name='email-status-transitions'
              id='email-status-transitions'
              className='email-status-transitions'
            />
            <span className='flex flex-col justify-start'>
              <span className='font-publicSans font-semibold text-xs text-font-primary'>
                Email Status Transitions
              </span>
              <span className='text-font-tertiary font-publicSans font-normal text-[11px]'>
                Receive an email whenever an inspector triages, assigns, or
                resolves your case.
              </span>
            </span>
          </label>
          <label
            htmlFor='urgent-sms-alerts'
            className='flex items-start gap-3.25'>
            <input
              type='checkbox'
              name='urgent-sms-alerts'
              id='urgent-sms-alerts'
              className='urgent-sms-alerts'
            />
            <span className='flex flex-col justify-start'>
              <span className='font-publicSans font-semibold text-xs text-font-primary'>
                Urgent SMS Alerts
              </span>
              <span className='text-font-tertiary font-publicSans font-normal text-[11px]'>
                Receive text messages when emergency crews need physical gate
                access.
              </span>
            </span>
          </label>
          <label
            htmlFor='weekly-ward-resolution-digest'
            className='flex items-start gap-3.25'>
            <input
              type='checkbox'
              name='weekly-ward-resolution-digest'
              id='weekly-ward-resolution-digest'
              className='weekly-ward-resolution-digest'
            />
            <span className='flex flex-col justify-start'>
              <span className='font-publicSans font-semibold text-xs text-font-primary'>
                Weekly Ward Resolution Digest
              </span>
              <span className='text-font-tertiary font-publicSans font-normal text-[11px]'>
                Summary of all public infrastructure projects completed in your
                postal code.
              </span>
            </span>
          </label>
        </div>
        <button className='button button-primary w-fit'>
          Update alert preferences
        </button>
      </form>
    </section>
  );
}
