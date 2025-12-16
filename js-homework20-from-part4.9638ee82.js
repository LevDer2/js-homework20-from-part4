let e=document.querySelector(".search-form"),t=document.querySelector(".gallery"),a=document.querySelector(".btn-load"),s=1,i="";async function l(){try{let e=` https://pixabay.com/api/?image_type=photo&orientation=horizontal&q=${i}&page=${s}&per_page=12&key=53447549-63e4f657a81894568835d01b5`,t=await fetch(e);return(await t.json()).hits}catch(e){console.log(e)}}async function o(e){try{let a=e.map(({webformatURL:e,likes:t,views:a,comments:s,downloads:i})=>`<li class="gelery_items">
    <div class="photo-card">
  <img src="${e}" alt="${s}" />

  <div class="stats">
    <p class="stats-item">
      <i class="material-icons">thumb_up</i>
   ${t}
    </p>

    <p class="stats-item">
      <i class="material-icons">visibility</i>
      ${a}
    </p>

    <p class="stats-item">
      <i class="material-icons">comment</i>
     ${s}
    </p>

    <p class="stats-item">
      <i class="material-icons">cloud_download</i>
      ${i}
    </p>
  </div>
</div>
</li>`).join("");t.insertAdjacentHTML("beforeend",a)}catch(e){console.log(e)}}async function n(e){try{e&&(t.innerHTML="",s=1);let i=await l();console.log(i),o(i),12===i.length&&(s+=1,a.style.display="flex")}catch(e){console.log(e)}}e.addEventListener("submit",async e=>{e.preventDefault(),i=e.currentTarget.elements.query.value.trim(),await n(!0)});let r=document.createElement("div");r.classList.add("sentinel"),t.after(r);let c=!1;new IntersectionObserver(async([e])=>{if(e.isIntersecting&&!c){c=!0;try{await n(!1)}finally{c=!1}}},{root:null,rootMargin:"300px",threshold:0}).observe(r);
//# sourceMappingURL=js-homework20-from-part4.9638ee82.js.map
