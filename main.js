document.addEventListener('DOMContentLoaded', () => {
  const App = {
    // 1. DATA: Centralized data management
    data: {
      products: {
        perfumes: [
          {name: "natura classic homem", desc: "A fragrância clássica para o homem moderno.", price: "R$ 99,99", img: "imagem produtos/floresta123/homem1.jpeg"},
          {name: "Natura Linha Águas", desc: "Perfeito para ocasiões especiais.", price: "R$ 65,00", img: "imagem produtos/floresta123/seriaguas.jpeg"},
          {name: "Natura Una", desc: "A melhor expressão da beleza.", price: "R$ 220,00", img: "imagem produtos/floresta123/una.jpeg"},
          {name: "Avon 300km/h", desc: "Fragrâncias Dramer e Quantum Super.", price: "R$ 50,00", img: "imagem produtos/floresta123/300km.jpeg"},
          {name: "Avon Aquavibe", desc: "Aroma de flores 1L.", price: "R$ 58,00", img: "imagem produtos/floresta123/colonia.jpeg"},
          {name: "Natura Ekos Linha Ryo", desc: "Sua melhor expressão.", price: "R$ 100,00", img: "imagem produtos/floresta123/ekos perf.jpeg"},
          {name: "Natura Homem", desc: "Fragrância masculina clássica Sagaz e Essence.", price: "R$ 140,00", img: "imagem produtos/floresta123/homem2.jpeg"},
          {name: "Natura #Urbano", desc: "Para o homem moderno e conectado.", price: "R$ 130,00", img: "imagem produtos/floresta123/urbano.jpeg"},
          {name: "Avon Roll-on", desc: "Proteção e frescor para o dia a dia.", price: "R$ 5,99", img: "imagem produtos/floresta123/misto.jpeg"},
          {name: "Essencial Oud", desc: "Amadeirado intenso e sofisticado.", price: "R$ 130,00", img: "imagem produtos/floresta123/essecial.jpeg"},
          {name: "Natura Linha Kaiak", desc: "Fragrância amadeirada, Ventura e Aero.", price: "R$ 90,00", img: "imagem produtos/floresta123/kaiak.jpeg"},
          {name: "Oboticário Linda Irresistível", desc: "Floral intenso e misterioso.", price: "R$ 150,00", img: "imagem produtos/floresta123/lunairres.jpeg"},
          {name: "Colônia Natura Tododia Body", desc: "Adocicado e impactante.", price: "R$ 40,00", img: "imagem produtos/floresta123/perfumeboy.jpeg"},
          {name: "Natura Homem Coragio", desc: "É ter coragem de agir com o coração.", price: "R$ 200,00", img: "imagem produtos/floresta123/homem3.jpeg"}
        ],
        sabonetes: [
          {name: "Avon Gel Esfoliante Facial 3x1", desc: "Para todos os tipos de pele: esfolia, limpa e purifica.", price: "R$ 15,00", img: "crean/gel.jpeg"},
          {name: "Avon Renew Sabonete de Limpeza Facial", desc: "Para todos os tipos de pele, com extrato de carvão.", price: "R$ 30,00", img: "crean/renew.jpeg"}
        ],
        hidratantes: [
          {name: "Creme para Mãos Avon Care Luvas de Silicone", desc: "Forma uma camada protetora invisível para as mãos.", price: "R$ 15,00", img: "crean/hidramao.jpeg"},
          {name: "Natura Ekos Maracujá", desc: " colonia da linha ekos.", price: "R$ 80,00", img: "crean/hacu.jpeg"},
          {name: "Natura Ekos Açaí Polpa Hidratante", desc: "Polpa desodorante com bioativo da amazônia para pele revitalizada.", price: "R$ 49,99", img: "crean/hacu.jpeg"},
          {name: "Natura Ekos Buriti Polpa Hidratante", desc: "Polpa desodorante corporal que protege e hidrata a pele.", price: "R$ 49,99", img: "crean/hacu.jpeg"},
          {name: "Avon Make Up Remover Loção", desc: "Loção suave para remover maquiagem dos olhos.", price: "R$ 15,00", img: "crean/removemak.jpeg"}
        ],
        capilares: [
          {name: "Hairfly Creme 2x1 Uva", desc: "Brilho intenso com óleo de linhaça para pentear e hidratar.", price: "R$ 30,00", img: "crean/hairfly.jpeg"},
          {name: "Hairfly Creme 2x1 Morango", desc: "Nutrição para cabelos com óleo de oliva para pentear e hidratar.", price: "R$ 30,00", img: "crean/hairfly.jpeg"},
          {name: "Hairfly Creme 2x1 Chocolate", desc: "Antirressecamento com óleo de macadâmia para pentear e hidratar.", price: "R$ 30,00", img: "crean/hairfly.jpeg"},
          {name: "Hairfly Creme 2x1 Melancia", desc: "Cachos definidos com óleo de argan para pentear e hidratar.", price: "R$ 30,00", img: "crean/hairfly.jpeg"},
          {name: "Natura Lumina Kit Tratamento Intensivo", desc: " tratamento intensivo de cabelos cada und.", price: "R$ 50,00", img: "crean/lunina.jpeg"},
          {name: "Natura Lumina Shampoo", desc: "Shampoo para cabelos quimicamente danificados.", price: "R$ 35,00", img: "crean/lunina.jpeg"},
          {name: "Natura Lumina Condicionador", desc: "Condicionador Pro-reconstrutor para cabelos danificados.", price: "R$ 35,00", img: "crean/lunina.jpeg"},
          {name: "Haskell Cavalo Forte Shampoo", desc: "Shampoo para força, brilho e crescimento dos cabelos.", price: "R$ 50,00", img: "crean/forte.jpeg"},
          {name: "Haskell Cavalo Forte Condicionador", desc: "Condicionador para força, brilho e crescimento dos cabelos.", price: "R$ 50,00", img: "crean/forte.jpeg"},
          {name: "Haskell Cavalo Forte Máscara", desc: "Máscara de hidratação profunda para cabelos fortes.", price: "R$ 45,00", img: "crean/forte.jpeg"},
          {name: "Tutanat Condicionador Tutano Natural", desc: "Nutrição para cabelos sem vida com tutano natural.", price: "R$ 20,00", img: "crean/concional.jpeg"},
        ],
        infantil: [
          {name: "Natura Mamãe e Bebê Colônia", desc: "Cheirinho suave e seguro para o seu bebê.", price: "R$ 50,00", img: "imagem produtos/floresta123/bebe.jpeg"},
          {name: "Natura Naturé Banho de Chuva", desc: "Fragrância vibrante e divertida para crianças.", price: "R$ 50,00", img: "imagem produtos/floresta123/kids1.jpeg"},
        ]
      },
      carouselInstances: [],
    },

    // 2. CART: Shopping cart logic
    cart: {
      items: [],
      currentModalProduct: null,

      add(product) {
        this.items.push(product);
        alert(`${product.name} adicionado ao carrinho!`);
        this.update();
      },

      update() {
        const counter = document.querySelector('.cart-counter');
        if (this.items.length === 0) {
          counter.style.display = 'none';
          return;
        }

        counter.textContent = this.items.length;
        counter.style.display = 'flex';

        let message = "Olá! Tenho interesse nos seguintes produtos:%0A";
        this.items.forEach((item, i) => {
          message += `${i + 1}. [${item.category}] ${item.name} - ${item.price}%0A`;
        });

        const whatsappLink = `https://api.whatsapp.com/send?phone=5581979141462&text=${encodeURIComponent(message)}`;
        document.querySelector('.whatsapp-btn').href = whatsappLink;
      }
    },

    // 3. UI: DOM manipulation and rendering
    ui: {
      createProductCard(product, category) {
        const card = document.createElement("div");
        card.className = `product-card ${category}`;
        card.innerHTML = `
          <img src="${product.img}" alt="Imagem do produto ${product.name}" class="product-img" loading="lazy" decoding="async" width="220" height="140" />
          <div class="product-card-content">
            <div class="product-name">${product.name}</div>
            <div class="product-desc">${product.desc}</div>
            <div class="product-price">${product.price}</div>
          </div>
          <button class="buy-btn">Adicionar ao Carrinho</button>
        `;

        card.addEventListener('click', (e) => {
          if (!e.target.classList.contains('buy-btn')) {
            this.openModal(product, category);
          }
        });

        card.querySelector('.buy-btn').addEventListener('click', (e) => {
          e.stopPropagation();
          App.cart.add({ ...product, category });
        });

        return card;
      },

      openModal(product, category) {
        App.cart.currentModalProduct = { ...product, category };
        document.getElementById('modal-img').src = product.img;
        document.getElementById('modal-name').textContent = product.name;
        document.getElementById('modal-desc').textContent = product.desc;
        document.getElementById('modal-price').textContent = product.price;
        document.getElementById('product-modal').classList.add('visible');
      },

      closeModal() {
        document.getElementById('product-modal').classList.remove('visible');
        App.cart.currentModalProduct = null;
      },

      renderCarousel(carouselId, products, currentPage, itemsToShow, category) {
        const carousel = document.getElementById(carouselId);
        carousel.innerHTML = "";

        for (let i = 0; i < itemsToShow; i++) {
          const skeleton = document.createElement('div');
          skeleton.className = 'skeleton-card';
          skeleton.innerHTML = `<div class="skeleton-img"></div><div class="skeleton-text long"></div><div class="skeleton-text short"></div><div class="skeleton-text"></div>`;
          carousel.appendChild(skeleton);
        }

        setTimeout(() => {
          carousel.innerHTML = "";
          const start = currentPage * itemsToShow;
          const pageItems = products.slice(start, start + itemsToShow);

          pageItems.forEach((prod, index) => {
            const card = this.createProductCard(prod, category);
            carousel.appendChild(card);
            setTimeout(() => card.classList.add('visible'), index * 100);
          });
        }, 700);
      }
    },

    // 4. CAROUSEL: Reusable carousel logic
    carousel: {
      setup(config) {
        const getItemsToShow = () => window.innerWidth <= 480 ? 1 : (window.innerWidth <= 768 ? 2 : 3);
        let itemsToShow = getItemsToShow();
        let currentPage = 0;
        let totalPages = Math.ceil(config.products.length / itemsToShow);

        const prevBtn = document.getElementById(config.prevBtnId);
        const nextBtn = document.getElementById(config.nextBtnId);

        const update = () => {
          App.ui.renderCarousel(config.carouselId, config.products, currentPage, itemsToShow, config.category);
          prevBtn.disabled = currentPage === 0;
          nextBtn.disabled = currentPage >= totalPages - 1;
        };

        prevBtn.addEventListener('click', () => {
          if (currentPage > 0) {
            currentPage--;
            update();
          }
        });

        nextBtn.addEventListener('click', () => {
          if (currentPage < totalPages - 1) {
            currentPage++;
            update();
          }
        });

        window.addEventListener('resize', () => {
          const newItemsToShow = getItemsToShow();
          if (newItemsToShow !== itemsToShow) {
            itemsToShow = newItemsToShow;
            totalPages = Math.ceil(config.products.length / itemsToShow);
            currentPage = Math.min(currentPage, totalPages - 1);
            update();
          }
        });

        update();
        return { config, update };
      }
    },

    // 5. CHATBOT: Encapsulated chatbot logic
    chatbot: {
      chatFlow: {
        initial: { message: "Olá! Sou sua assistente virtual da Floresta de Fragrância. Como posso ajudar?", options: { "products": "Ver Produtos", "doubts": "Dúvidas Frequentes", "attendant": "Falar com Atendente" } },
        products: { message: "Ótimo! Nossos produtos são divididos por categorias. Qual delas você gostaria de explorar?", options: { "women": "Mulheres", "men": "Homens", "kids": "Crianças" } },
        women: { message: "Temos fragrâncias florais e doces incríveis para mulheres. Você pode vê-las na seção 'Mulheres' em nossa revista!", end: true },
        men: { message: "Nossa linha masculina tem perfumes amadeirados e frescos marcantes. Explore na seção 'Homens'!", end: true },
        kids: { message: "Para os pequenos, temos aromas divertidos e suaves. Confira na seção 'Crianças'!", end: true },
        doubts: { message: "Nossos produtos são hipoalergênicos e não testados em animais. Para outras dúvidas, a melhor opção é falar com um de nossos especialistas.", options: { "attendant": "Falar com Atendente" } },
        attendant: { message: "Perfeito! Para falar com um atendente, por favor, clique no botão do WhatsApp aqui no site. Ele já está com seu carrinho pronto!", end: true }
      },
      
      addMessage(text, type, options = null) {
        const chatBody = document.getElementById('chat-body');
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${type}`;
        messageDiv.innerHTML = text;

        if (options) {
          const optionsDiv = document.createElement('div');
          optionsDiv.className = 'chat-options';
          for (const key in options) {
            const button = document.createElement('button');
            button.dataset.next = key;
            button.textContent = options[key];
            button.addEventListener('click', this.handleOptionClick.bind(this));
            optionsDiv.appendChild(button);
          }
          messageDiv.appendChild(optionsDiv);
        }
        
        chatBody.appendChild(messageDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
      },

      handleOptionClick(e) {
        const nextState = e.target.dataset.next;
        const userMessage = e.target.textContent;
        
        this.addMessage(userMessage, 'user');
        e.target.parentElement.querySelectorAll('button').forEach(btn => btn.disabled = true);

        setTimeout(() => {
          const flow = this.chatFlow[nextState];
          this.addMessage(flow.message, 'bot', flow.options);
        }, 600);
      },

      init() {
        const chatbotToggler = document.getElementById('chatbot-toggler');
        const chatbotWindow = document.getElementById('chatbot-window');
        chatbotToggler.addEventListener('click', () => {
          chatbotWindow.classList.toggle('open');
          if (chatbotWindow.classList.contains('open') && document.getElementById('chat-body').children.length === 0) {
            const initialState = this.chatFlow.initial;
            setTimeout(() => this.addMessage(initialState.message, 'bot', initialState.options), 500);
          }
        });
      }
    },

    // 6. EVENTS: Centralized event listeners
    events: {
      setupModalListeners() {
        const modal = document.getElementById('product-modal');
        document.getElementById('modal-close-btn').addEventListener('click', App.ui.closeModal);
        modal.addEventListener('click', (e) => e.target === modal && App.ui.closeModal());
        document.getElementById('modal-buy-btn').addEventListener('click', () => {
          if (App.cart.currentModalProduct) {
            App.cart.add(App.cart.currentModalProduct);
            App.ui.closeModal();
          }
        });
      },

      setupSearchListener() {
        document.getElementById('search-bar').addEventListener('input', (e) => {
          const searchTerm = e.target.value.toLowerCase().trim();
          App.data.carouselInstances.forEach(instance => {
            const originalProducts = App.data.products[instance.config.categoryKey];
            instance.config.products = originalProducts.filter(p => p.name.toLowerCase().includes(searchTerm));
            instance.update();
          });
        });
      }
    },

    // 7. INIT: Application entry point
    init() {
      const carouselConfigs = [
        { carouselId: "carousel-perfumes", prevBtnId: "prevWomenBtn", nextBtnId: "nextWomenBtn", categoryKey: "perfumes", category: "perfumes" },
        { carouselId: "carousel-sabonetes", prevBtnId: "prevSaboneteBtn", nextBtnId: "nextSaboneteBtn", categoryKey: "sabonetes", category: "sabonetes" },
        { carouselId: "carousel-hidratantes", prevBtnId: "prevHidratanteBtn", nextBtnId: "nextHidratanteBtn", categoryKey: "hidratantes", category: "hidratantes" },
        { carouselId: "carousel-capilares", prevBtnId: "prevKidsBtn", nextBtnId: "nextKidsBtn", categoryKey: "capilares", category: "capilares" },
        { carouselId: "carousel-infantil", prevBtnId: "prevInfantilBtn", nextBtnId: "nextInfantilBtn", categoryKey: "infantil", category: "hidratantes" }
      ];

      carouselConfigs.forEach(config => {
        // Pass a copy of the products array to allow filtering without modifying the original data source
        const instance = this.carousel.setup({ ...config, products: [...this.data.products[config.categoryKey]] });
        this.data.carouselInstances.push(instance);
      });

      this.events.setupModalListeners();
      this.events.setupSearchListener();
      this.chatbot.init();
    }
  };

  App.init();
});