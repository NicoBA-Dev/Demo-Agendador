// Quita las horas que ya pasaron cuando el día elegido es hoy
export const availableSlots = (timeSlots, date, now = new Date()) => {
  const isToday = date?.toDateString() === now.toDateString();
  const minutesNow = now.getHours() * 60 + now.getMinutes();

  return Object.entries(timeSlots)
    .map(([period, slots]) => [
      period,
      slots.filter((time) => {
        const [h, m] = time.split(':').map(Number);
        return !isToday || h * 60 + m > minutesNow;
      }),
    ])
    .filter(([, slots]) => slots.length > 0);
};
