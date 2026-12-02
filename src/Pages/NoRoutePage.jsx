import { useSelector } from "react-redux";
import { useNavigate } from "react-router";

export default function NoRoutePage() {
  const userLoggedIn = useSelector((state) => state.userLogin.loggedIn);

  console.log(userLoggedIn.role);

  const navigate = useNavigate();

  const handleClick = () => {
    if (userLoggedIn.role === "Admin") {
      return navigate("/admin/escalation-desk");
    }

    return navigate("/");
  };

  return (
    <div className='w-full min-h-dvh flex flex-col justify-center items-center bg-bg-secondary'>
      <img
        src='/assets/illustration/404-illustration.svg'
        alt='404-illustration'
        className='size-50 lg:size-70'
      />
      <div className='flex flex-col gap-3 justify-center items-center text-center'>
        <h1 className='title text-xl lg:text-4xl'>
          Oops, looks like you're lost
        </h1>
        <p className='description text-sm lg:text-base'>
          The page you're looking for isn't here. No worries, you can get back
          on track with the button below.
        </p>
        <button
          onClick={handleClick}
          type='button'
          className='bg-bg-primary rounded-full text-font-quaternary px-3 py-1.5 lg:px-4 lg:py-2 text-xs lg:text-sm hover:opacity-90 cursor-pointer'>
          Back to Home
        </button>
      </div>
    </div>
  );
}
