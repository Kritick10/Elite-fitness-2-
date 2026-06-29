// COUNTER ANIMATION
function animateCounter(id, target){
  let count = 0;
  let speed = target / 100;

  let interval = setInterval(()=>{
    count += speed;

    if(count >= target){
      count = target;
      clearInterval(interval);
    }

    document.getElementById(id).innerText = Math.floor(count);
  },20);
}

// START COUNTERS WHEN PAGE LOADS
window.onload = ()=>{
  animateCounter("t1", 5000);
  animateCounter("t2", 120);
  animateCounter("t3", 98);
};
