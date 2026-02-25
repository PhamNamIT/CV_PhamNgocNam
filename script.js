/* ===== FADE / ZOOM ===== */
const animatedItems = document.querySelectorAll('.animate');

const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }
    });
},{threshold:0.3});

animatedItems.forEach(el=>observer.observe(el));

/* ===== SKILL BAR ===== */
const bars = document.querySelectorAll('.bar-fill');

const barObserver = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.style.width = entry.target.dataset.level;
        }
    });
},{threshold:0.5});

bars.forEach(bar=>barObserver.observe(bar));

/* ===== STAGGER TAG ===== */
document.querySelectorAll('.list').forEach(list=>{
    const tags = list.querySelectorAll('.tag');
    const tagObserver = new IntersectionObserver(entries=>{
        if(entries[0].isIntersecting){
            tags.forEach((tag,i)=>{
                setTimeout(()=>tag.classList.add('show'), i*150);
            });
        }
    },{threshold:0.3});
    tagObserver.observe(list);
});