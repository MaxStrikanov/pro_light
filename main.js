
import './style.scss'
import { glow } from './public/components/glow'
import { qviz } from './public/components/qviz'
import { parallax } from './public/components/parallax'
import { gsap } from "gsap";
    
import { ScrollTrigger } from "gsap/ScrollTrigger";

glow()
qviz()

parallax()

gsap.registerPlugin(ScrollTrigger);

const track = document.querySelector(".brands__track");
const logos = document.querySelector(".brands__logos");

gsap.to(track, {
  x: () => -(logos.scrollWidth - track.offsetWidth), // сдвигаем ровно на ширину контента
  ease: "none",
  scrollTrigger: {
    trigger: ".brands_marquee",
    start: "top bottom",   // когда низ экрана доходит до блока
    end: "bottom top",     // до полного выхода блока
    scrub: true            // плавное связывание с прокруткой
  }
});