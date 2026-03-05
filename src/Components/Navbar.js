import React from 'react'
import"./navbar.css"
function Navbar() {
  return (
    <div className='nav'>
      <div class="top-bar">
    <div class="top-bar__links">
      <a href="#">BILLETS ET HOSPITALITÉ</a>
      <a href="#">FIFA+</a>
      <a href="#">FIFA STORE</a>
      <a href="#">INSIDE FIFA</a>
    </div>
  </div>

  
  <nav class="navbar">
    
    <div class="navbar__left">
      <button class="bass" aria-label="Menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
      <a href="#" class="navbar__logo">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/FIFA_logo_without_slogan.svg/120px-FIFA_logo_without_slogan.svg.png" alt="FIFA" />
      </a>
      <a href="#" class="navbar__wc-badge">
        <img src="/fifa.jpg" alt="WC 2026" />
      </a>
    </div>


    <ul class="navbar__links">
      <li><a href="#">SCORES ET MATCHS</a></li>
      <li><a href="#">CLASSEMENTS</a></li>
      <li><a href="#">ÉQUIPES</a></li>
      <li><a href="#">QUALIFICATIONS</a></li>
      <li><a href="#">LES PAYS ET LES VILLES HÔTES</a></li>
      <li><a href="#">BILLETS</a></li>
      <li><a href="#">HOSPITALITÉ</a></li>
      <li><a href="#">LE COIN DES FANS</a></li>
    </ul>

    


    <div class="navbar__actions">
      <button class="icon-btn" aria-label="Rechercher">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
      </button>
      <button class="icon-btn" aria-label="Langue">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>
      </button>
      <button class="icon-btn" aria-label="Compte">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
      </button>
    </div>
  </nav>




<div class="banner1">
<div class="banner">
    <div class="banner__inner">

    
      <div class="banner__info">
        <img
          src="/fifa.jpg"
          alt="FIFA World Cup 2026"
          class="banner__trophy"
        />
        <div class="banner__text">
          <h2 class="banner__title">Coupe du Monde de la FIFA 2026™</h2>
          <p class="banner__dates">11 juin – 19 juillet 2026</p>
        </div>
      </div>

    
      <div class="banner__countdown">
        <div class="countdown__unit">
          <span class="countdown__number" id="days">100</span>
          <span class="countdown__label">jours</span>
        </div>
        <div class="countdown__unit">
          <span class="countdown__number" id="hours">08</span>
          <span class="countdown__label">heures</span>
        </div>
        <div class="countdown__unit">
          <span class="countdown__number" id="minutes">10</span>
          <span class="countdown__label">minutes</span>
        </div>
        <div class="countdown__unit">
          <span class="countdown__number" id="seconds">21</span>
          <span class="countdown__label">secs</span>
        </div>
      </div>

    
      <a href="#" class="banner__btn">Voir les matches</a>

    </div>
  </div>
</div>


<div>
      
        <div className='titleStyle'>
          <span>FIFA CARDS</span>
          <div>ULTIMATE TEAM • SAISON 2026 </div>
        </div>

        <div className='counterStyle'>
          JOUEURS • ÉDITION SPÉCIALE
        </div></div>




























 <div className="App">
      <video autoPlay muted loop className="video-bg">
        <source src="/play.mp4" type="video/mp4" />
      </video>
</div>

  


  
    </div>
  )
}

export default Navbar
