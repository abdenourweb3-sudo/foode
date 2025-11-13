var nav = document.querySelector('.navigation-wrap');
window.onscroll = function(){
  if(document.documentElement.scrollTop > 20){
    nav.classList.add('scroll-on')
  }
  else {
    nav.classList.remove('scroll-on')
  }
}



document.addEventListener("DOMContentLoaded", () => {
  function counter(id, end, duration) {
    let obj = document.getElementById(id);
    let start = 0;
    let step = Math.ceil(duration / end);

    let timer = setInterval(() => {
      start++;
      obj.textContent = start;
      if (start >= end) clearInterval(timer);
    }, step);
  }

  counter("count1", 1000, 3000);
  counter("count2", 2500, 3000);
  counter("count3", 500, 3000);
  counter("count4", 7000, 3000);
});
