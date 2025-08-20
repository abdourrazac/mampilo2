// Animation du header au scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
      header.style.background = 'rgba(255, 0, 0, 0.95)';
    } else {
      header.style.background = 'rgba(255, 0, 0, 0.9)';
    }
  });
  
  // Panier de courses
  let panier = [];
  let totalPanier = 0;
  
  // Fonction pour ajouter un produit au panier
  function ajouterAuPanier(nom, prix) {
    const produit = {
      nom: nom,
      prix: prix,
      quantite: 1
    };
    
    // Vérifier si le produit existe déjà dans le panier
    const produitExistant = panier.find(item => item.nom === nom);
    
    if (produitExistant) {
      produitExistant.quantite++;
    } else {
      panier.push(produit);
    }
    
    totalPanier += prix;
    mettreAJourPanier();
    afficherNotification(`${nom} ajouté au panier!`);
  }
  
  // Fonction pour mettre à jour l'affichage du panier
  function mettreAJourPanier() {
    const nombreArticles = panier.reduce((total, item) => total + item.quantite, 0);
    const lienPanier = document.querySelector('a[href="#panier"]');
    if (lienPanier) {
      lienPanier.innerHTML = `🛒 MON PANIER (${nombreArticles}) <span class="nav-desc">Total: ${totalPanier} FCFA</span>`;
    }
  }
  
  // Fonction pour afficher une notification
  function afficherNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #4CAF50;
      color: white;
      padding: 1rem 2rem;
      border-radius: 5px;
      z-index: 1000;
      animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }
  
  // Ajouter les événements aux boutons "Ajouter au panier"
  document.addEventListener('DOMContentLoaded', () => {
    const boutonsAjouter = document.querySelectorAll('.add-to-cart');
    
    boutonsAjouter.forEach(bouton => {
      bouton.addEventListener('click', (e) => {
        const carte = e.target.closest('.product-card');
        const nom = carte.querySelector('h4').textContent;
        const prixText = carte.querySelector('.price').textContent;
        const prix = parseInt(prixText.replace(/[^\d]/g, ''));
        
        ajouterAuPanier(nom, prix);
      });
    });
    
    // Animation d'apparition des cartes
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);
    
    document.querySelectorAll('.product-card, .service-card').forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(card);
    });
  });
  
  // Validation du formulaire de contact
  const contactForm = document.querySelector('.form-contact');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nom = document.getElementById('nom').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    if (!nom || !email || !message) {
      alert('Veuillez remplir tous les champs');
      return;
    }
    
    alert('Message envoyé avec succès!');
    contactForm.reset();
  });
  