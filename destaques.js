document.addEventListener('DOMContentLoaded', () => {
    // --- Lógica do Skeleton Screen ---
    const cards = document.querySelectorAll('.highlight-card');
    // Adiciona a classe 'loading' para mostrar os skeletons
    cards.forEach(card => card.classList.add('loading'));

    // Remove a classe 'loading' após um tempo para revelar o conteúdo
    setTimeout(() => {
        cards.forEach((card, index) => {
            setTimeout(() => card.classList.remove('loading'), index * 100);
        });
    }, 1000); // Simula 1 segundo de carregamento

    // --- Lógica de Filtragem ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const highlightCards = document.querySelectorAll('.highlight-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove a classe 'active' de todos os botões
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Adiciona a classe 'active' ao botão clicado
            button.classList.add('active');

            const filter = button.dataset.filter;

            highlightCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });


    // --- Lógica de Curtidas e Comentários ---
    const likeButtons = document.querySelectorAll('.like-btn');

    likeButtons.forEach(button => {
      const likeCountSpan = button.querySelector('.like-count');
      let currentLikes = Math.floor(Math.random() * 50) + 5; // Inicia com um número aleatório entre 5 e 54
      likeCountSpan.textContent = currentLikes;

      button.addEventListener('click', (e) => {
        e.stopPropagation(); // Impede que o clique se propague para outros elementos
        button.classList.toggle('liked');

        // Atualiza o contador
        currentLikes += button.classList.contains('liked') ? 1 : -1;
        likeCountSpan.textContent = currentLikes;
      });
    });

    const commentButtons = document.querySelectorAll('.comment-btn');
    commentButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = button.closest('.highlight-card');
        const commentInputArea = card.querySelector('.comment-input-area');
        commentInputArea.classList.toggle('visible');
      });
    });

    const commentInputs = document.querySelectorAll('.comment-input');
    commentInputs.forEach(input => {
      const card = input.closest('.highlight-card');
      const submitButton = card.querySelector('.submit-comment-btn');
      const counter = card.querySelector('.char-counter');

      // Desabilita o botão de publicar inicialmente
      submitButton.disabled = true;

      input.addEventListener('input', () => {
        const currentLength = input.value.length;
        counter.textContent = `${currentLength} / 150`;

        // Habilita ou desabilita o botão com base no conteúdo
        submitButton.disabled = input.value.trim().length === 0;
      });
    });


    const submitCommentButtons = document.querySelectorAll('.submit-comment-btn');
    submitCommentButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = button.closest('.highlight-card');
        const commentInput = card.querySelector('.comment-input');
        const commentsList = card.querySelector('.comments-list');
        const counter = card.querySelector('.char-counter');
        const commentText = commentInput.value.trim();

        if (commentText) {
          const newComment = document.createElement('li');
          newComment.className = 'comment-item';
          newComment.textContent = `Anônimo: ${commentText}`;
          commentsList.appendChild(newComment);

          commentInput.value = ''; // Limpa o campo
          counter.textContent = '0 / 150'; // Reseta o contador
          button.disabled = true; // Desabilita o botão novamente
        } else {
          // Adiciona feedback visual de erro
          commentInput.classList.add('error');
          setTimeout(() => {
            commentInput.classList.remove('error');
          }, 500); // Remove a classe de erro após a animação
        }
      });
    });
  });