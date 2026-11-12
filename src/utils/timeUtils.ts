/**
 * Time utility to calculate real-time gym opening status in Indian Standard Time (IST, UTC+5:30).
 */

export interface GymLiveStatus {
  isOpen: boolean;
  currentSession: 'morning' | 'evening' | null;
  statusText: string;
  nextSessionText: string;
  minutesRemainingInSession?: number;
  istTimeString: string;
}

export function getGymLiveStatus(customDate?: Date): GymLiveStatus {
  const now = customDate || new Date();

  // Convert to IST (UTC + 5 hours 30 minutes)
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const istDate = new Date(utc + (3600000 * 5.5));

  const hours = istDate.getHours();
  const minutes = istDate.getMinutes();
  const day = istDate.getDay(); // 0 is Sunday, 1 is Monday ... 6 is Saturday

  const totalMinutes = hours * 60 + minutes;

  // Morning: 6:00 AM (360 mins) to 9:00 AM (540 mins)
  const morningStart = 6 * 60; // 360
  const morningEnd = 9 * 60; // 540

  // Evening: 6:00 PM (1080 mins) to 9:30 PM (1290 mins)
  const eveningStart = 18 * 60; // 1080
  const eveningEnd = 21 * 60 + 30; // 1290

  const timeFormatter = new Intl.DateTimeFormat('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata'
  });
  const istTimeString = timeFormatter.format(now);

  // If Sunday: Sunday maintenance or closed schedule
  if (day === 0) {
    return {
      isOpen: false,
      currentSession: null,
      statusText: "Closed Today (Sunday Maintenance)",
      nextSessionText: "Morning batch opens Monday at 6:00 AM",
      istTimeString
    };
  }

  // Check if inside morning batch
  if (totalMinutes >= morningStart && totalMinutes < morningEnd) {
    const remaining = morningEnd - totalMinutes;
    return {
      isOpen: true,
      currentSession: 'morning',
      statusText: "Open Now · Morning Batch Active",
      nextSessionText: `Morning batch ends at 9:00 AM (${remaining} min remaining)`,
      minutesRemainingInSession: remaining,
      istTimeString
    };
  }

  // Check if inside evening batch
  if (totalMinutes >= eveningStart && totalMinutes < eveningEnd) {
    const remaining = eveningEnd - totalMinutes;
    return {
      isOpen: true,
      currentSession: 'evening',
      statusText: "Open Now · Evening Batch Active",
      nextSessionText: `Evening batch ends at 9:30 PM (${remaining} min remaining)`,
      minutesRemainingInSession: remaining,
      istTimeString
    };
  }

  // If before morning batch (00:00 - 05:59)
  if (totalMinutes < morningStart) {
    const diff = morningStart - totalMinutes;
    const hrs = Math.floor(diff / 60);
    const mins = diff % 60;
    const timeRemaining = hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
    return {
      isOpen: false,
      currentSession: null,
      statusText: "Closed Now · Opens at 6:00 AM",
      nextSessionText: `Morning batch begins in ${timeRemaining}`,
      istTimeString
    };
  }

  // If between morning and evening batch (09:00 - 17:59)
  if (totalMinutes >= morningEnd && totalMinutes < eveningStart) {
    const diff = eveningStart - totalMinutes;
    const hrs = Math.floor(diff / 60);
    const mins = diff % 60;
    const timeRemaining = hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
    return {
      isOpen: false,
      currentSession: null,
      statusText: "Closed For Floor Break · Opens 6:00 PM",
      nextSessionText: `Evening batch opens at 6:00 PM (in ${timeRemaining})`,
      istTimeString
    };
  }

  // If after evening batch (21:30 - 23:59)
  return {
    isOpen: false,
    currentSession: null,
    statusText: "Closed For The Day",
    nextSessionText: "Morning batch opens tomorrow at 6:00 AM",
    istTimeString
  };
}
