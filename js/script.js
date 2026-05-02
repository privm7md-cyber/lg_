// إرجاع المستخدم لأعلى الصفحة عند التحديث
if (history.scrollRestoration) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

// تيست انميشن عند Scroll





document.addEventListener("DOMContentLoaded", function () {

  const elements = document.querySelectorAll(".animate");

  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("show");
      }
    });
  });

  elements.forEach(el=>{
    observer.observe(el);
  });

});




// بدايه جزء التايتل 






const cards = document.querySelectorAll(".title [class^='icon-']");

cards.forEach(card => {

card.addEventListener("mousemove",(e)=>{

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

card.style.background = `radial-gradient(circle at ${x}px ${y}px,#ffffff,#f7f7f7)`;

});

card.addEventListener("mouseleave",()=>{

card.style.background="#fff";

});

});
// نهايه جزء التايتل 







// تفعيل مكتبه aos




AOS.init({

duration:1000,

once:true,

offset:120

});





// start code js of section title



document.addEventListener("DOMContentLoaded", () => {
const cards = document.querySelectorAll(".title [class^='icon-']");
const buttons = document.querySelectorAll(".title button");
const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity = "1";
entry.target.style.transform = "translateY(0)";

}

});

},{threshold:0.2});

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(60px)";
card.style.transition="all 0.7s cubic-bezier(.2,.8,.2,1)";

observer.observe(card);

});


cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

const centerX = rect.width/2;
const centerY = rect.height/2;

const rotateX = ((y-centerY)/centerY)*8;
const rotateY = ((centerX-x)/centerX)*8;

card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-20px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0)";

});

});

buttons.forEach(button=>{

button.addEventListener("click",(e)=>{

const circle = document.createElement("span");

const rect = button.getBoundingClientRect();

const size = Math.max(rect.width,rect.height);

circle.style.width=size+"px";
circle.style.height=size+"px";

circle.style.position="absolute";
circle.style.borderRadius="50%";
circle.style.background="rgba(255,255,255,0.6)";
circle.style.left=e.clientX-rect.left-size/2+"px";
circle.style.top=e.clientY-rect.top-size/2+"px";
circle.style.transform="scale(0)";
circle.style.animation="ripple 0.6s linear";
circle.style.pointerEvents="none";

button.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});


cards.forEach(card=>{

card.addEventListener("click",()=>{

card.style.transform="scale(0.95)";

setTimeout(()=>{

card.style.transform="translateY(-8px)";

},120);

});

});

});




// end code js of section title



// تحويل زارا اقراء المزيد عن خدماتنا




function smoothScroll(targetId, duration = 1200){

  const target = document.getElementById(targetId);

  if(!target) return;

  const startPosition = window.pageYOffset;
  const targetPosition = target.getBoundingClientRect().top + startPosition;

  const distance = targetPosition - startPosition;

  let startTime = null;
  let animationFrame;

  function animation(currentTime){

    if(startTime === null) startTime = currentTime;

    const timeElapsed = currentTime - startTime;

    const position = easeInOutQuad(timeElapsed, startPosition, distance, duration);

    window.scrollTo(0, position);

    if(timeElapsed < duration){
      animationFrame = requestAnimationFrame(animation);
    }

  }

  function easeInOutQuad(t, b, c, d){

    t /= d / 2;

    if(t < 1){
      return c/2 * t * t + b;
    }

    t--;

    return -c/2 * (t*(t-2) - 1) + b;

  }

  cancelAnimationFrame(animationFrame);

  requestAnimationFrame(animation);

}

const btn1 = document.querySelector(".go-to");
const btn2 = document.querySelector(".go-to-1");
const btn3 = document.querySelector(".go-to-2");
const btn4 = document.querySelector(".go-to-3");

if(btn1){
  btn1.addEventListener("click", function(e){
    e.preventDefault();
    smoothScroll("washing-machine-repair");
  });
}

if(btn2){
  btn2.addEventListener("click", function(e){
    e.preventDefault();
    smoothScroll("washing-machine-repair-1");
  });
}

if(btn3){
  btn3.addEventListener("click", function(e){
    e.preventDefault();
    smoothScroll("lg-air-conditioner-repair-2");
  });
}
if(btn4){
  btn4.addEventListener("click", function(e){
    e.preventDefault();
    smoothScroll("lg-air-conditioner-repair-3");
  });
}




// اختفاء النفبار عند Scroll





const headerEl = document.querySelector('.header');
const firstSection = document.querySelector('.hero');

window.addEventListener('scroll', function () {
  if(!headerEl || !firstSection) return;

  const sectionBottom = firstSection.offsetTop + firstSection.offsetHeight;

  if(window.pageYOffset > sectionBottom - 50){
    headerEl.classList.add('hide-navbar');
  } else {
    headerEl.classList.remove('hide-navbar');
  }

});












// Fade-in للكروت عند Scroll



const feedbackCards = document.querySelectorAll('.feedback-card > div');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.2 });

feedbackCards.forEach(card => observer.observe(card));
const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
    const target = +counter.dataset.target;
    let current = 0;

    const increment = Math.ceil(target / 150); // حجم الخطوة

    const updateCounter = () => {
        if(current < target){
            current += increment;
            if(current > target) current = target;
            counter.innerText = current.toLocaleString() + "+"; // علامة +
            setTimeout(updateCounter, 25); // سرعة العداد
        }
    }

    updateCounter();
});
const countersSlash = document.querySelectorAll('.counter-slash');

countersSlash.forEach(counter => {
    const targetFirst = +counter.dataset.targetFirst;
    const targetSecond = +counter.dataset.targetSecond;

    let currentFirst = 0;
    let currentSecond = 0;

    const incrementFirst = 1; 
    const incrementSecond = 1;

    const updateCounter = () => {
        if(currentFirst < targetFirst || currentSecond < targetSecond){
            
            if(currentFirst < targetFirst){
                currentFirst += incrementFirst;
                if(currentFirst > targetFirst) currentFirst = targetFirst;
            }

            if(currentSecond < targetSecond){
                currentSecond += incrementSecond;
                if(currentSecond > targetSecond) currentSecond = targetSecond;
            }

            counter.innerText = currentFirst + "/" + currentSecond;
            setTimeout(updateCounter, 150); // سرعة العد
        }
    }

    updateCounter();
});






// يدايه js صفحه مين خدمه 




try {
  gsap.utils.toArray(".servies-item").forEach((item, i) => {
    gsap.from(item, {
      scrollTrigger: {
        trigger: item,
        start: "top 88%",
        toggleActions: "play none none none"
      },
      x: i % 2 === 0 ? -80 : 80,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out"
    });
  });
} catch (e) {
  console.warn("mini services GSAP skipped:", e);
}

document.addEventListener("DOMContentLoaded", () => {

  gsap.from(".hero h1", {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    stagger: 0.3 
  });


  gsap.from(".hero p", {
    y: 40,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    delay: 0.6
  });






  // أزرار الـ CTA




  gsap.from(".icon-home i", {
    y: 20,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    delay: 1.2,
    stagger: 0.25
  });

  // إضافة تأثير Float للوجو مع حركة خفيفة للأيقونات



  gsap.to(".header .logo img", {
    y: -6,
    duration: 3,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
  });

});


gsap.fromTo(
  ".cta-buttons a",
  { y: 30, autoAlpha: 0 },
  {
    y: 0,
    autoAlpha: 1,
    duration: 0.8,
    ease: "back.out(1.7)",
    delay: 0.9,
    stagger: 0.2,
    clearProps: "transform,opacity"
  }
);




// /* ===== JS متوافق مع CSS المرسل (.mini-services-lg ...) =====



(function(){
  const $ = (sel, ctx=document) => Array.from((ctx||document).querySelectorAll(sel));
  const styleId = 'mini-services-enhance-styles';
  if(!document.getElementById(styleId)){
    const s = document.createElement('style');
    s.id = styleId;
    s.textContent = `
      /* reveal defaults */
      .reveal { opacity: 0; transform: translateY(24px) scale(.995); will-change: opacity, transform; }
      .reveal.in-view { opacity: 1; transform: none; transition: opacity .7s cubic-bezier(.2,.9,.25,1), transform .7s cubic-bezier(.2,.9,.25,1); }
      /* ripple span */
      .ripple-span{ position:absolute; border-radius:50%; pointer-events:none; transform:scale(.2); opacity:.95; }
      /* faq open state helper (for nicer animation fallback) */
      .faq-open > p { transition: max-height .36s cubic-bezier(.2,.9,.25,1), padding .28s ease; }
    `;
    document.head.appendChild(s);
  }

  const addRevealTargets = () => {
    const targets = [
      '.service-content > *',
      '.service-content p',
      '.service-content li',
      '.service-content h2',
      '.service-content h3',
      '.service-sidebar > *',
      '.service-box li',
      '.faq-box h4'
    ];
    const set = new Set();
    targets.forEach(sel => $(sel).forEach(el => set.add(el)));
    Array.from(set).forEach((el, idx) => {
      if(!el.classList.contains('reveal')) el.classList.add('reveal');
      el.style.transitionDelay = (Math.min(400, idx * 30)) + 'ms';
    });
  };
  const initRevealObserver = () => {
    const options = { threshold: 0.12 };
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(en => {
        if(en.isIntersecting){
          en.target.classList.add('in-view');
          io.unobserve(en.target);
        }
      });
    }, options);
    $('.reveal').forEach(el => io.observe(el));
  };
  const initFAQ = () => {
    $('.faq-box').forEach(box => {
      const headers = Array.from(box.querySelectorAll('h4'));
      headers.forEach(h => {
        if(!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '0');
        const p = h.nextElementSibling;
        if(p && p.tagName.toLowerCase() === 'p'){
          p.style.maxHeight = '0px';
          p.style.paddingTop = '0px';
        }
        const toggle = () => {
          if(!p) return;
          const isOpen = p.style.maxHeight && p.style.maxHeight !== '0px';
          headers.forEach(h2 => {
            if(h2 === h) return;
            const p2 = h2.nextElementSibling;
            if(p2 && p2.tagName.toLowerCase() === 'p'){
              p2.style.maxHeight = '0px';
              p2.style.paddingTop = '0px';
              h2.parentElement.classList.remove('faq-open');
            }
          });
          if(isOpen){
            p.style.maxHeight = '0px';
            p.style.paddingTop = '0px';
            h.parentElement.classList.remove('faq-open');
          } else {
            p.style.maxHeight = (p.scrollHeight + 24) + 'px';
            p.style.paddingTop = '12px';
            h.parentElement.classList.add('faq-open');
          }
        };
        h.addEventListener('click', toggle);
        h.addEventListener('keydown', (ev) => {
          if(ev.key === 'Enter' || ev.key === ' '){
            ev.preventDefault();
            toggle();
          }
        });
      });
    });
  };

  const initParallax = () => {
    $('.service-img').forEach(card => {
      const img = card.querySelector('img');
      if(!img) return;
      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        const clientX = e.clientX ?? (e.touches && e.touches[0].clientX);
        const clientY = e.clientY ?? (e.touches && e.touches[0].clientY);
        if(clientX == null) return;
        const x = (clientX - rect.left) / rect.width - 0.5;
        const y = (clientY - rect.top) / rect.height - 0.5;
        const tx = x * 10;
        const ty = y * 8;
        const rz = x * 2;
        img.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(1.05) rotate(${rz}deg)`;
      };
      const onLeave = () => {
        img.style.transform = 'translate3d(0,0,0) scale(1) rotate(0deg)';
      };
      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
      card.addEventListener('touchstart', (e)=> onMove(e), {passive:true});
      card.addEventListener('touchmove', (e)=> onMove(e), {passive:true});
      card.addEventListener('touchend', ()=> onLeave());
    });
  };
  const initRipple = () => {
    const createRipple = (e) => {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const circle = document.createElement('span');
      const size = Math.max(rect.width, rect.height) * 1.6;
      circle.className = 'ripple-span';
      circle.style.width = circle.style.height = size + 'px';
      const left = (e.clientX ?? (e.touches && e.touches[0].clientX)) - rect.left - size/2;
      const top = (e.clientY ?? (e.touches && e.touches[0].clientY)) - rect.top - size/2;
      circle.style.left = left + 'px';
      circle.style.top = top + 'px';
      circle.style.background = 'radial-gradient(circle, rgba(255,255,255,0.9), rgba(255,255,255,0.12))';
      circle.style.position = 'absolute';
      circle.style.opacity = '0.95';
      circle.style.transform = 'scale(.2)';
      circle.style.transition = 'transform 520ms cubic-bezier(.2,.9,.25,1), opacity 520ms linear';
      el.style.position = getComputedStyle(el).position === 'static' ? 'relative' : getComputedStyle(el).position;
      el.style.overflow = 'hidden';
      el.appendChild(circle);
      requestAnimationFrame(()=> {
        circle.style.transform = 'scale(1)';
        circle.style.opacity = '0';
      });
      setTimeout(()=> { circle.remove(); }, 700);
    };

    const targets = $('.service-box li');
    targets.forEach(t => {
      t.addEventListener('click', createRipple);
      t.addEventListener('touchstart', createRipple, {passive:true});
    });
  };

  /* ===== Fast delegated WhatsApp opener (reads config from #wa-config data-wa) ===== */
  const initWhatsAppDelegate = () => {
    const cfg = document.getElementById('wa-config');
    const placeholder = 'ضع اللينك هنا';
    let cfgVal = cfg ? (cfg.getAttribute('data-wa') || '').trim() : '';
    if(!cfgVal || cfgVal === placeholder) cfgVal = '12345678910'; // safe default

    document.addEventListener('click', (ev) => {
      const li = ev.target.closest('.service-box ul li, .services-list li, .services-list-1 li');
      if(!li) return;
      ev.preventDefault();
      const label = (li.textContent || '').trim();

      let url = cfgVal;
      // If cfgVal looks like a phone (digits and +) build wa.me link, else treat as full URL
      const looksLikePhone = /^\+?[0-9]{6,}$/.test(url.replace(/[^0-9\+]/g,''));
      if(looksLikePhone && !/api\.whatsapp\.com|wa\.me|^https?:\/\//.test(url)){
        const num = url.replace(/[^0-9\+]/g,'');
        url = `https://wa.me/${num}?text=${encodeURIComponent(`مرحبًا، أود الاستعلام عن خدمة: ${label}`)}`;
      } else {
        // treat as URL; append text param
        if(!/^https?:\/\//.test(url)) url = 'https://' + url;
        url += (url.includes('?') ? '&' : '?') + 'text=' + encodeURIComponent(`مرحبًا، أود الاستعلام عن خدمة: ${label}`);
      }

      window.open(url, '_blank');
    }, {passive: true});
  };

  /* ===== initialize everything (safe to call multiple times) ===== */
  const initAll = () => {
    addRevealTargets();
    initRevealObserver();
    initFAQ();
    initParallax();
    initRipple();
    initWhatsAppDelegate();
  };

  // run on DOM ready
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', initAll);
  } else initAll();

  /* ===== optional: re-init on heavy DOM changes (if you load content dynamically) ===== */
  // window.addEventListener('load', initAll);

})();
  // Dynamic navigation for "اقرء المزيد" buttons inside service cards.
  // - Finds all .button elements that are inside a .servies-item card
  // - Reads the parent card's data-link attribute
  // - Plays a fade-out animation, then navigates using window.location.href
  // Uses: querySelectorAll, addEventListener, closest

  document.addEventListener('DOMContentLoaded', function () {
    // Select all buttons inside service cards
    const buttons = document.querySelectorAll('.servies-item .button');

    buttons.forEach(btn => {
      // small accessibility: make sure non-native-button elements get keyboard support
      // (Here our elements are native <button>, so this is optional)

      btn.addEventListener('click', function (ev) {
        ev.preventDefault();

        // find the ancestor .servies-item
        const card = btn.closest('.servies-item');
        if (!card) return; // safety

        // read the data-link attribute
        const link = card.getAttribute('data-link') || card.dataset.link;
        if (!link) return; // nothing to do if no link

        // add a quick pressed feedback to the button
        btn.classList.add('btn-pressed');

        // trigger a fade-out on the root so the entire page fades
        document.documentElement.classList.add('fade-out');
        document.body.classList.add('fade-out');

        // after a short delay (300ms) navigate to the target
        setTimeout(() => {
          // Use window.open to open the target in a new tab/window
          // If the link is a relative path it will resolve relative to current page
          window.open(link, '_blank');
        }, 300);
      });
    });

    // Optional: keyboard activation for focused buttons (Enter / Space)
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.classList.contains('button')) {
        document.activeElement.click();
      }
    });
  });




//  testtttttttttttttttttttttttttttttt
//  testtttttttttttttttttttttttttttttt
//  testtttttttttttttttttttttttttttttt
//  testtttttttttttttttttttttttttttttt
//  testtttttttttttttttttttttttttttttt
//  testtttttttttttttttttttttttttttttt


// ── HEADER: SCROLL HIDE + SCROLLED CLASS
(function(){
  const h = document.getElementById('site-header');
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > lastY && y > 120) h.classList.add('hidden');
    else h.classList.remove('hidden');
    h.classList.toggle('scrolled', y > 40);
    lastY = y;
  }, { passive: true });
})();
 

 
// ── SCROLL REVEAL
(function(){
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.10 });
  els.forEach(el => io.observe(el));
})();
 
// ── FAQ ACCORDION
(function(){
  document.querySelectorAll('.faq-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const body = item.querySelector('.faq-body');
      const isOpen = item.classList.contains('open');
 
      // close all
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-body').style.maxHeight = '0';
      });
 
      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
})();
 
// ── COUNTER ANIMATION
(function(){
  const statEls = document.querySelectorAll('.stat-num[data-target]');
  let animated = false;
 
  function formatNum(n) {
    if (n >= 1000) return (n / 1000).toFixed(0) + 'K';
    return n.toString();
  }
 
  function animate() {
    statEls.forEach(el => {
      const target = +el.dataset.target;
      const suffix = el.querySelector('span') ? el.querySelector('span').outerHTML : '';
      let current = 0;
      const duration = 2200;
      const step = 16;
      const inc = target / (duration / step);
      const timer = setInterval(() => {
        current += inc;
        if (current >= target) { current = target; clearInterval(timer); }
        el.innerHTML = formatNum(Math.floor(current)) + suffix;
      }, step);
    });
  }
 
  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    const io = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !animated) {
        animated = true;
        animate();
      }
    }, { threshold: 0.25 });
    io.observe(statsSection);
  }
})();


// ================================================================
//                  FOOTER JAVASCRIPT
// ================================================================

// --- Back to Top Button ---
(function(){
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  // Show/hide button based on scroll position
  window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  // Smooth scroll to top on click
  backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
})();


// --- Newsletter Form Validation ---
(function(){
  const form = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('newsletter-email');
  const messageDiv = document.getElementById('newsletter-message');
  const submitBtn = document.getElementById('newsletter-btn');

  if (!form || !emailInput || !messageDiv) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Clear previous messages
    messageDiv.className = 'newsletter-message';
    messageDiv.textContent = '';

    if (!email) {
      messageDiv.className = 'newsletter-message error';
      messageDiv.textContent = '⚠️ يرجى إدخال بريدك الإلكتروني';
      shakeInput(emailInput);
      return;
    }

    if (!emailRegex.test(email)) {
      messageDiv.className = 'newsletter-message error';
      messageDiv.textContent = '⚠️ يرجى إدخال بريد إلكتروني صحيح';
      shakeInput(emailInput);
      return;
    }

    // Simulate subscription success
    submitBtn.disabled = true;
    submitBtn.querySelector('span').textContent = 'جاري الاشتراك...';

    setTimeout(function() {
      messageDiv.className = 'newsletter-message success';
      messageDiv.textContent = '✅ تم الاشتراك بنجاح! شكرًا لك';
      emailInput.value = '';
      submitBtn.disabled = false;
      submitBtn.querySelector('span').textContent = 'اشترك الآن';

      // Auto-clear success message after 5 seconds
      setTimeout(function() {
        messageDiv.className = 'newsletter-message';
        messageDiv.textContent = '';
      }, 5000);
    }, 1200);
  });

  function shakeInput(el) {
    el.style.animation = 'shake 0.4s ease';
    setTimeout(function() {
      el.style.animation = '';
    }, 400);
  }

  // Add shake keyframes dynamically
  if (!document.getElementById('footer-shake-style')) {
    const style = document.createElement('style');
    style.id = 'footer-shake-style';
    style.textContent = `
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-6px); }
        40% { transform: translateX(6px); }
        60% { transform: translateX(-4px); }
        80% { transform: translateX(4px); }
      }
    `;
    document.head.appendChild(style);
  }
})();


// --- Footer Fade-In Animation ---
(function(){
  const footerCols = document.querySelectorAll('.site-footer .footer-col');
  if (!footerCols.length) return;

  const footerObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry, index) {
      if (entry.isIntersecting) {
        // Add staggered delay
        setTimeout(function() {
          entry.target.classList.add('footer-visible');
        }, index * 120);
        footerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  footerCols.forEach(function(col) {
    footerObserver.observe(col);
  });
})();


// --- Social Link Hover Sound Effect (subtle animation) ---
(function(){
  const socialLinks = document.querySelectorAll('.social-link');
  socialLinks.forEach(function(link) {
    link.addEventListener('mouseenter', function() {
      this.style.transition = 'all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)';
    });
    link.addEventListener('mouseleave', function() {
      this.style.transition = 'all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)';
    });
  });
})();
