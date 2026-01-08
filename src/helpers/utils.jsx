const computeTime = (minutes) => {
  let time = {};


  time.day = Math.floor(minutes / (60 * 24));

  time.hour = Math.floor((minutes % (60 * 24)) / 60);

  time.minutes = Math.floor(minutes % 60);



  return time;
}

export { computeTime };