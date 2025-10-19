function createProfileCard() {
  const currentTime = Date.now();

  const profileData = {
    name: 'Anozie Okwudilichukwu',
    bio: 'Full-stack developer passionate about building accessible and user-friendly web applications.',
    avatar: 'assets/profile.jpg', // ✅ your photo
    socialLinks: [
      { network: 'twitter', url: 'https://x.com/okwytex410?t=pjk23ERP8NjKsR7ozomnNA&s=09', label: 'Twitter' },
      { network: 'github', url: 'https://github.com/Okwytexx4810/AnozieOkwy.git', label: 'GitHub' },
      { network: 'linkedin', url: 'https://linkedin.com/in/anozie-okwudilichukwu-78a926256', label: 'LinkedIn' }
    ],
    hobbies: ['Reading', 'Football'],
    dislikes: ['Loud noises']
  };

  return `
    <article class="profile-card">
      <header class="profile-header">
        <figure class="avatar-container">
          <img src="${profileData.avatar}" alt="Profile photo of ${profileData.name}" class="avatar" />
        </figure>
        <div class="profile-info">
          <h2>${profileData.name}</h2>
          <p>${profileData.bio}</p>
          <time>${new Date(currentTime).toLocaleString()}</time>
        </div>
      </header>

      <nav class="social-links" aria-label="Social media links">
        <h3>Connect With Me</h3>
        <ul>
          ${profileData.socialLinks
            .map(
              link => `
              <li>
                <a href="${link.url}" target="_blank" rel="noopener noreferrer">
                  ${link.label}
                </a>
              </li>`
            )
            .join('')}
        </ul>
      </nav>

      <section class="hobbies-section">
        <h3>Hobbies</h3>
        <ul>
          ${profileData.hobbies.map(hobby => `<li>${hobby}</li>`).join('')}
        </ul>
      </section>

      <section class="dislikes-section">
        <h3>Dislikes</h3>
        <ul>
          ${profileData.dislikes.map(dislike => `<li>${dislike}</li>`).join('')}
        </ul>
      </section>
    </article>
  `;
}

document.querySelector('#app').innerHTML = createProfileCard();
