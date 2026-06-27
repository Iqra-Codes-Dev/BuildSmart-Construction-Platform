// nabar -----------------------------
  window.onscroll = function() {
    const navContainer = document.querySelector('.navbar-container');
    const heroSection = document.querySelector('.hero-main');
    const heroHeight = heroSection.offsetHeight;
    if (window.pageYOffset > (heroHeight - 50)) { 
      navContainer.classList.add('scrolled');
    } else {
      navContainer.classList.remove('scrolled');
    }
  };




// animateCircles---------------------------
const animateCircles = () => {
    const circles = document.querySelectorAll('.stat-circle');
    
    circles.forEach(circle => {
        const targetNumber = parseInt(circle.getAttribute('data-target'));
        const percentageText = circle.querySelector('.percentage');
        const circlePath = circle.querySelector('.circle');
        
        let currentNumber = 0;
        const duration = 2000;
        const increment = targetNumber / (duration / 16); 

        const updateCount = () => {
            if (currentNumber < targetNumber) {
                currentNumber += increment;
                const displayNum = Math.ceil(currentNumber);
                percentageText.innerHTML = displayNum;
               
                const progress = (displayNum / (targetNumber * 1.1)) * 100; 
                circlePath.setAttribute('stroke-dasharray', `${progress}, 100`);
                
                requestAnimationFrame(updateCount);
            } else {
                percentageText.innerHTML = targetNumber;
            }
        };
        updateCount();
    });
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCircles();
            observer.unobserve(entry.target); 
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-circle').forEach(div => observer.observe(div));