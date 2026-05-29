import rawTalks from './talks-raw-data.js';

function formatTime(date) {
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
}

function generateSchedule(talks) {
  const schedule = [];
  let currentTime = new Date();
  currentTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

  let talkCounter = 0;
  for (let i = 0; i < talks.length; i++) {
    const talk = { ...talks[i] }; // Create a copy to avoid modifying raw data

    // Add talk to schedule
    talk.start_time = formatTime(currentTime);
    currentTime.setMinutes(currentTime.getMinutes() + talk.duration);
    talk.end_time = formatTime(currentTime);
    schedule.push(talk);
    talkCounter++;

    // Add 10-minute transition after each talk, except the last one
    if (i < talks.length - 1) {
      currentTime.setMinutes(currentTime.getMinutes() + 10);
    }

    // Insert 1-hour lunch break after the second talk
    if (talkCounter === 2) {
      const lunchStartTime = formatTime(currentTime);
      currentTime.setMinutes(currentTime.getMinutes() + 60); // 1 hour lunch
      const lunchEndTime = formatTime(currentTime);
      schedule.push({
        id: "lunch-break",
        title: "Lunch Break",
        speakers: [],
        categories: ["Break"],
        duration: 60,
        description: "Enjoy a delicious lunch and network with fellow attendees!",
        start_time: lunchStartTime,
        end_time: lunchEndTime
      });
      currentTime.setMinutes(currentTime.getMinutes() + 10); // 10-minute transition after lunch as well
    }
  }

  return JSON.stringify(schedule, null, 2);
}

const scheduledTalks = generateSchedule(rawTalks);
console.log(scheduledTalks);
