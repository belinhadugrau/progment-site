document.addEventListener('DOMContentLoaded', () => {
    const postInput = document.getElementById('post-input');
    const btnPublish = document.getElementById('btn-publish');
    const feedContainer = document.getElementById('community-feed');

    // Usuário logado fictício
    const currentUser = {
        name: 'João Silva',
        avatar: 'https://ui-avatars.com/api/?name=João+Silva&background=02528A&color=fff',
        tag: 'Estudante'
    };

    // Posts iniciais mockados (caso não haja nada no LocalStorage)
    const initialPosts = [
        {
            id: 1,
            authorName: 'Maria Oliveira',
            authorAvatar: 'https://ui-avatars.com/api/?name=Maria+Oliveira&background=F78A3A&color=fff',
            time: 'Há 2 horas',
            tag: 'Biologia',
            tagClass: 'tag-bio',
            content: 'Alguém tem um bom macete para decorar as fases da mitose? Sempre confundo Anáfase com Telófase! 🧬',
            likes: 12,
            comments: 4,
            isLiked: false,
            attachment: null
        },
        {
            id: 2,
            authorName: 'Carlos Eduardo',
            authorAvatar: 'https://ui-avatars.com/api/?name=Carlos+Eduardo&background=333&color=fff',
            time: 'Há 5 horas',
            tag: 'Redação',
            tagClass: 'tag-essay',
            content: 'Acabei de disponibilizar meus modelos de redação coringa para o ENEM 2026. Usem com sabedoria! 📝✨',
            likes: 45,
            comments: 8,
            isLiked: false,
            attachment: { icon: 'ph-file-pdf', name: 'Modelos_Redacao_Nota1000.pdf' }
        }
    ];

    // Carregar posts do LocalStorage ou usar os iniciais
    let posts = JSON.parse(localStorage.getItem('progment_posts')) || initialPosts;

    // Função para salvar no LocalStorage
    function savePosts() {
        localStorage.setItem('progment_posts', JSON.stringify(posts));
    }

    // Função para renderizar o feed
    function renderFeed() {
        if (!feedContainer) return;
        feedContainer.innerHTML = ''; // Limpar feed

        posts.forEach(post => {
            const postCard = document.createElement('div');
            postCard.className = 'post-card fade-in';
            postCard.style.opacity = 1; // Para pular a animação no carregamento inicial

            let attachmentHtml = '';
            if (post.attachment) {
                attachmentHtml = `
                    <div class="attachment-preview">
                        <i class="ph ${post.attachment.icon}"></i>
                        <span>${post.attachment.name}</span>
                    </div>
                `;
            }

            postCard.innerHTML = `
                <div class="post-header">
                    <img src="${post.authorAvatar}" alt="User" class="avatar-sm">
                    <div class="post-meta">
                        <h4>${post.authorName}</h4>
                        <span>${post.time} • <span class="tag ${post.tagClass}">${post.tag}</span></span>
                    </div>
                </div>
                <div class="post-content">
                    <p>${post.content}</p>
                    ${attachmentHtml}
                </div>
                <div class="post-actions">
                    <button class="action-btn like-btn ${post.isLiked ? 'active' : ''}" data-id="${post.id}">
                        <i class="${post.isLiked ? 'ph-fill' : 'ph'} ph-heart"></i> ${post.likes}
                    </button>
                    <button class="action-btn"><i class="ph ph-chat-circle"></i> ${post.comments} Comentários</button>
                    <button class="action-btn"><i class="ph ph-bookmark-simple"></i> Salvar</button>
                </div>
            `;
            feedContainer.appendChild(postCard);
        });

        // Adicionar eventos aos novos botões de curtir
        const likeBtns = document.querySelectorAll('.like-btn');
        likeBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const postId = parseInt(e.currentTarget.getAttribute('data-id'));
                toggleLike(postId);
            });
        });
    }

    // Função para alternar curtida
    function toggleLike(postId) {
        const post = posts.find(p => p.id === postId);
        if (post) {
            if (post.isLiked) {
                post.likes--;
                post.isLiked = false;
            } else {
                post.likes++;
                post.isLiked = true;
            }
            savePosts();
            renderFeed();
        }
    }

    // Publicar novo post
    function publishPost() {
        const text = postInput.value.trim();
        if (text === '') return;

        const newPost = {
            id: Date.now(),
            authorName: currentUser.name,
            authorAvatar: currentUser.avatar,
            time: 'Agora mesmo',
            tag: 'Geral',
            tagClass: 'tag-math', // tag genérica azul
            content: text,
            likes: 0,
            comments: 0,
            isLiked: false,
            attachment: null
        };

        // Adiciona no topo da lista
        posts.unshift(newPost);
        savePosts();
        
        postInput.value = '';
        renderFeed();
    }

    if (btnPublish && postInput) {
        btnPublish.addEventListener('click', publishPost);
        postInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                publishPost();
            }
        });
    }

    // Renderizar ao carregar a página
    renderFeed();
});
