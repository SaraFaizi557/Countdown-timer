import React, { useEffect, useState } from "react";


const LAUNCH_TIME = new Date("2026-12-31T23:59:59").getTime();

const getTimeLeft = () => {
  const diff = LAUNCH_TIME - Date.now();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
};

const Card = ({ label, value }) => (
  <div className="flex flex-col gap-5 items-center justify-center">
    <div
      className="relative flex h-[80px] w-[90px] lg:h-[140px] md:h-[120px] md:w-[130px] sm:h-[100px] sm:w-[110px] lg:w-[160px] items-center justify-center
                 rounded-lg bg-[var(--Dark-desaturated)]
                 shadow-[0_10px_0_rgba(0,0,0,0.35)] overflow-hidden"
    >

      <div className="absolute inset-x-0 top-1/2 h-px bg-black/30" />
      <div className="absolute left-0 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--Very-dark-black)]" />
      <div className="absolute right-0 top-1/2 h-3 w-3 translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--Very-dark-black)]" />

      <span className="text-[var(--Soft-red)] text-[2rem] lg:text-[5.5rem] md:text-[4rem] sm:text-[3rem] font-bold leading-none">
        {String(value).padStart(2, "0")}
      </span>
    </div>
    <p className="lg:text-md md:text-sm sm:text-sm text-xs tracking-[.4rem] uppercase font-bold text-[var(--Grayish-blue)]">
      {label}
    </p>
  </div>
);

const App = () => {
  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const id = setInterval(() => {
      setTime(getTimeLeft());
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-[var(--Very-dark-black)] bg-[url('/assets/bg-stars.svg')] bg-no-repeat bg-cover">
      <div className="flex flex-col h-full items-center justify-center gap-20">
        <h1 className="text-[var(--White)] tracking-[.2rem] lg:text-2xl md:text-2xl sm:text-xl text-xl font-semibold lg:tracking-[.5rem] md:tracking-[.5rem] sm:tracking-[.4rem] uppercase">
          We're launching soon
        </h1>

        <div className="flex items-center justify-center lg:gap-10 md:gap-8 sm:gap-6 gap-3.5">
          <Card label="Days" value={time.days} />
          <Card label="Hours" value={time.hours} />
          <Card label="Minutes" value={time.minutes} />
          <Card label="Seconds" value={time.seconds} />
        </div>
      </div>

      <div className="relative w-screen">
        <img
          className="w-screen"
          src="/assets/pattern-hills.svg"
          alt="pattern"
        />

        <div className="absolute inset-x-0 bottom-10 flex items-center justify-center gap-6 z-10">
          <img src="/assets/icon-facebook.svg" alt="facebook" />
          <img src="/assets/icon-instagram.svg" alt="instagram" />
          <img src="/assets/icon-pinterest.svg" alt="pinterest" />
        </div>
      </div>
    </div>
  );
};

export default App;
