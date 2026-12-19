"use client";

import { useEffect, useRef, useState } from "react";
import { booking } from "@/content/site";
import { buttonClass } from "./Button";

const option =
  "flex cursor-pointer items-center justify-center rounded-control border bg-white px-2 py-3 text-[15px] font-medium transition-colors duration-150 has-checked:border-2 has-checked:border-epidermis has-checked:bg-tint has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-epidermis";

export function Booking() {
  const [day, setDay] = useState("thu-14");
  const [time, setTime] = useState("10:15 AM");
  const [booked, setBooked] = useState(false);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const moved = useRef(false);

  const dayName = booking.days.find((d) => d.id === day)?.long ?? "";
  const slot = `${dayName} at ${time}`;

  useEffect(() => {
    if (!moved.current) return;
    if (booked) confirmation.current?.focus();
    else
      form.current
        ?.querySelector<HTMLInputElement>("input[name=day]:checked")
        ?.focus();
  }, [booked]);

  function toggle(next: boolean) {
    moved.current = true;
    setBooked(next);
  }

  return (
    <section id="book" aria-labelledby="book-title" className="section-space">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="book-title" className="max-w-[520px] text-section">
            {booking.title}
          </h2>
          <p className="mt-6 max-w-[500px] text-large text-soft">
            {booking.text}
          </p>
        </div>

        <div className="rounded-card border border-hairline bg-white p-6 lg:p-9">
          {booked ? (
            <div>
              <span
                aria-hidden
                className="block size-5 rounded-full border-[5px] border-epidermis bg-white"
              />
              <h3
                ref={confirmation}
                tabIndex={-1}
                className="mt-5 text-[40px] leading-tight outline-none lg:text-[48px]"
              >
                You&apos;re booked in
              </h3>
              <p className="mt-2 font-serif text-row text-epidermis">{slot}</p>
              <p className="mt-4 max-w-[400px] text-soft">
                {booking.confirmation}
              </p>
              <button
                type="button"
                onClick={() => toggle(false)}
                className={buttonClass("quiet", "mt-6")}
              >
                Change the time
              </button>
            </div>
          ) : (
            <form
              ref={form}
              onSubmit={(event) => {
                event.preventDefault();
                toggle(true);
              }}
            >
              <fieldset>
                <legend className="text-[15px] font-semibold">
                  {booking.month}
                </legend>
                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
                  {booking.days.map((d) => (
                    <label key={d.id} className={`${option} border-hairline`}>
                      <input
                        type="radio"
                        name="day"
                        value={d.id}
                        checked={day === d.id}
                        onChange={() => setDay(d.id)}
                        className="sr-only"
                      />
                      <span aria-hidden>{d.short}</span>
                      <span className="sr-only">
                        {d.long} {d.short.split(" ")[1]} {booking.month}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="mt-6">
                <legend className="text-[15px] font-semibold">
                  Open times
                </legend>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {booking.times.map((t) => (
                    <label key={t} className={`${option} border-hairline`}>
                      <input
                        type="radio"
                        name="time"
                        value={t}
                        checked={time === t}
                        onChange={() => setTime(t)}
                        className="sr-only"
                      />
                      {t}
                    </label>
                  ))}
                </div>
              </fieldset>

              <button
                type="submit"
                className={buttonClass("primary", "mt-6 w-full")}
              >
                Book {slot}
              </button>
              <p className="mt-3 text-center text-[14px] text-soft">
                {booking.demoNote}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
