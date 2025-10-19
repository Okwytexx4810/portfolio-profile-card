(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))o(e);new MutationObserver(e=>{for(const i of e)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&o(a)}).observe(document,{childList:!0,subtree:!0});function s(e){const i={};return e.integrity&&(i.integrity=e.integrity),e.referrerPolicy&&(i.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?i.credentials="include":e.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(e){if(e.ep)return;e.ep=!0;const i=s(e);fetch(e.href,i)}})();function l(){const r=Date.now(),t={name:"Alex Rivera",bio:"Full-stack developer passionate about building accessible and user-friendly web applications. Always learning, always growing.",avatar:"https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400",socialLinks:[{network:"twitter",url:"https://twitter.com/alexrivera",label:"Twitter"},{network:"github",url:"https://github.com/alexrivera",label:"GitHub"},{network:"linkedin",url:"https://linkedin.com/in/alexrivera",label:"LinkedIn"}],hobbies:["Photography","Hiking","Reading sci-fi novels","Playing guitar"],dislikes:["Traffic jams","Loud noises","Poorly documented code"]};return`
    <article class="profile-card" data-testid="test-profile-card">
      <header class="profile-header">
        <figure class="avatar-container">
          <img
            src="${t.avatar}"
            alt="Profile photo of ${t.name}"
            class="avatar"
            data-testid="test-user-avatar"
          />
        </figure>
        <div class="profile-info">
          <h2 class="user-name" data-testid="test-user-name">${t.name}</h2>
          <p class="user-bio" data-testid="test-user-bio">${t.bio}</p>
          <time class="user-time" data-testid="test-user-time" datetime="${new Date(r).toISOString()}">${r}</time>
        </div>
      </header>

      <nav class="social-links" aria-label="Social media links">
        <ul data-testid="test-user-social-links">
          ${t.socialLinks.map(s=>`
            <li>
              <a
                href="${s.url}"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="test-user-social-${s.network}"
                aria-label="${s.label}"
              >
                ${s.label}
              </a>
            </li>
          `).join("")}
        </ul>
      </nav>

      <section class="hobbies-section">
        <h3>Hobbies</h3>
        <ul data-testid="test-user-hobbies">
          ${t.hobbies.map(s=>`<li>${s}</li>`).join("")}
        </ul>
      </section>

      <section class="dislikes-section">
        <h3>Dislikes</h3>
        <ul data-testid="test-user-dislikes">
          ${t.dislikes.map(s=>`<li>${s}</li>`).join("")}
        </ul>
      </section>
    </article>
  `}document.querySelector("#app").innerHTML=l();
