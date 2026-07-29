// ======================================
// SMOOTH SCROLL
// ======================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e){
        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({
            behavior:"smooth"
        });
    });
});

// ======================================
// SCROLL ANIMATION
// ======================================

const hiddenElements = document.querySelectorAll(
".hidden,.program-card,.faculty-card,.gallery-card,.event-card,.stat-box"
);

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

hiddenElements.forEach(el=>observer.observe(el));

// ======================================
// ANIMATED COUNTER
// ======================================

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

    counter.innerText="0";

    const updateCounter=()=>{

        const target=+counter.getAttribute("data-target");

        const c=+counter.innerText;

        const increment=target/200;

        if(c<target){

            counter.innerText=`${Math.ceil(c+increment)}`;

            setTimeout(updateCounter,15);

        }else{

            counter.innerText=target+"+";

        }

    };