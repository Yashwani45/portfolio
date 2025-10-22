// var typed=new Typed(".highlight",{
//     String:["Frontend developer","Web Developer"],
//     typeSpeed:100,
//     backDelay:100,
//     loop:true

//     });
    

document.addEventListener("DOMContentLoaded", function() {
  var typed = new Typed(".highlight", {
    strings: ["Frontend Developer", "Web Developer"],
    typeSpeed: 80,
    backSpeed: 60,
    loop: true
  });
});



window.onload = function() {
  // Animate horizontal skill bars
  document.querySelectorAll('.bar-fill').forEach(bar => {
    let width = bar.style.width;
    bar.style.width = 0;
    setTimeout(() => { bar.style.width = width; }, 300);
  });


  document.querySelectorAll('.circle-skill').forEach(skill => {
        let percent = skill.getAttribute('data-percent');
        let circle = skill.querySelector('.progress');
        let text = skill.querySelector('.percent span');
        let radius = circle.r.baseVal.value;
        let circumference = 2 * Math.PI * radius;

        circle.style.strokeDasharray = circumference;
        circle.style.strokeDashoffset = circumference;

        // Animate circle fill
        setTimeout(() => {
          let offset = circumference - (circumference * percent / 100);
          circle.style.strokeDashoffset = offset;
        }, 300);

        // Animate percentage counting
        let count = 0;
        let interval = setInterval(() => {
          if (count <= percent) {
            text.textContent = count + "%";
            count++;
          } else {
            clearInterval(interval);
          }
        }, 20);
      });
    };