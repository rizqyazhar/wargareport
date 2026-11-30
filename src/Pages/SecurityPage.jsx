export default function SecurityPage() {
  return (
    <section className='grid grid-cols-1 lg:grid-cols-12 justify-center gap-8'>
      <form className='lg:col-start-1 lg:col-end-8 px-6 lg:px-8 py-5 lg:py-6.5 flex flex-col gap-5 rounded-[20px] border border-border-primary bg-bg-tertiary'>
        <div className='form-header'>
          <h2 className='title text-lg'>Security</h2>
          <p className='description text-xs'>
            Change the password used to sign in to your WargaReport account.
          </p>
        </div>
        <div>
          <div className='input-container'>
            <label for='current-password-input' className='input-label'>
              <span className='eyebrow-heading'>Current Password</span>
            </label>
            <div className='input-box'>
              <div className='input-with-button'>
                <input
                  id='current-password-input'
                  className='input'
                  type='password'
                  placeholder='Enter current password'
                />
                <div className='eye-icon'></div>
              </div>
            </div>
          </div>
          <small className='text-[10px] font-publicSans text-font-tertiary'>
            Required to confirm any password change.
          </small>
        </div>
        <div>
          <div className='input-container'>
            <label for='new-password-input' className='input-label'>
              <span className='eyebrow-heading'>New Password</span>
            </label>
            <div className='input-box'>
              <div className='input-with-button'>
                <input
                  id='new-password-input'
                  className='input'
                  type='password'
                  placeholder='At least 8 characters'
                />
                <div className='eye-icon'></div>
              </div>
            </div>
          </div>
          <small className='text-[10px] font-publicSans text-font-tertiary'>
            Use at least 8 characters, including a letter and a number.
          </small>
        </div>
        <div>
          <div className='input-container'>
            <label for='confirm-new-password-input' className='input-label'>
              <span className='eyebrow-heading'>Confirm New Password</span>
            </label>
            <div className='input-box'>
              <div className='input-with-button'>
                <input
                  id='confirm-new-password-input'
                  className='input'
                  type='password'
                  placeholder='Re-enter new password'
                />
                <div className='eye-icon'></div>
              </div>
            </div>
          </div>
        </div>
        <button className='button button-primary w-fit'>Update password</button>
      </form>
    </section>
  );
}
