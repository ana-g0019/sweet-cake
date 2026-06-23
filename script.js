const productsData = [
    { id: 1, name: "Bolo de Morango com Chantilly", category: "cake", price: 79.90, img: "https://receitatodahora.com.br/wp-content/uploads/2022/03/bolo-de-morango-com-chantilly-scaled.jpg", desc: "Massa fofa, recheio de morango fresco." },
    { id: 2, name: "Trufas de Chocolate Belga", category: "sweet", price: 12.90, img: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=800&auto=format", desc: "Cobertura nobre e ganache cremosa." },
    { id: 3, name: "Pavê de Limão com Merengue", category: "dessert", price: 34.90, img: "https://www.receiteria.com.br/wp-content/uploads/torta-de-limao-classica-00.jpg", desc: "Camadas crocantes e toque cítrico." },
    { id: 4, name: "Bolo Red Velvet", category: "cake", price: 89.90, img: "https://www.receitasnestle.com.br/sites/default/files/srh_recipes/4f012df686c9759da04453742d8f3360.jpg", desc: "Clássico americano com cream cheese." },
    { id: 5, name: "Brigadeiros Gourmet", category: "sweet", price: 4.50, img: "https://www.receiteria.com.br/wp-content/uploads/receitas-de-brigadeiro-gourmet-4.jpg", desc: "Tradicional, ninho, pistache." },
    { id: 6, name: "Cheesecake de Frutas Vermelhas", category: "dessert", price: 42.90, img: "https://img.band.com.br/image/2025/10/22/cheesecake-de-frutas-vermelhas-receita-com-truque-para-um-recheio-cremoso-14186.jpg", desc: "Base crocante, cobertura especial." },
    { id: 7, name: "Bolo de Cenoura com Chocolate", category: "cake", price: 69.90, img: "https://www.oetker.com.br/assets/recipes/assets/11ed1b54a18b427ea8e7f7d141f0a34d/1272x764/bolo_cenoura_horizontal.webp", desc: "Macio com calda de chocolate." },
    { id: 8, name: "Macarons Coloridos", category: "sweet", price: 23.90, img: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=800&auto=format", desc: "Amêndoa e recheios finos." },
    { id: 9, name: "Petit Gateau", category: "dessert", price: 28.90, img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&auto=format", desc: "Coração derretido com sorvete." },
    { id: 10, name: "Bolo Personalizado", category: "cake", price: 149.90, img: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=800&auto=format", desc: "Completamente personalizável." },
    { id: 11, name: "Cupcakes Decorados", category: "sweet", price: 8.90, img: "https://i.pinimg.com/736x/78/be/02/78be0296ed303e00df80e7c669777417.jpg", desc: "Massas fofas com coberturas." },
    { id: 12, name: "Torta de Limão", category: "dessert", price: 45.90, img: "https://www.receiteria.com.br/wp-content/uploads/torta-de-limao-facil-capa.jpeg", desc: "Mousse de limão siciliano." }
];

let cart = [];
let carouselInterval;

// ===== CARROSSEL DO HERO =====
function initHeroCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    if (slides.length === 0) return;
    
    let currentIndex = 0;
    
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    }
    
    showSlide(0);
    carouselInterval = setInterval(nextSlide, 4000);
}

// ===== PRODUTOS =====
function renderProducts(filter = 'all') {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    const filtered = filter === 'all' ? productsData : productsData.filter(p => p.category === filter);
    grid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <img class="product-img" src="${p.img}" alt="${p.name}" loading="lazy">
            <div class="product-info">
                <h3>${p.name}</h3>
                <p>${p.desc}</p>
                <span class="price">R$ ${p.price.toFixed(2).replace('.', ',')}</span>
                <button class="btn-buy" data-id="${p.id}">🛒 Adicionar ao Carrinho</button>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.btn-buy').forEach(btn => {
        btn.addEventListener('click', () => addToCart(parseInt(btn.dataset.id)));
    });
}

function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(item => item.id === productId);
    existing ? existing.quantity++ : cart.push({ ...product, quantity: 1 });
    updateCartUI();
    updateInstallmentInfo();
    showToast(`${product.name} adicionado! 🍰`);
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const paymentDiv = document.getElementById('paymentMethods');
    
    const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
    if (cartCount) cartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Seu carrinho está vazio 🍰</p>';
        if (cartTotal) cartTotal.textContent = 'R$ 0,00';
        if (paymentDiv) paymentDiv.style.display = 'none';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div><h4>${item.name}</h4><p>R$ ${item.price.toFixed(2).replace('.', ',')}</p></div>
            <div class="cart-item-actions">
                <button onclick="changeQty(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQty(${item.id}, 1)">+</button>
                <button onclick="removeItem(${item.id})" style="background:#ff6b6b;">🗑️</button>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    if (cartTotal) cartTotal.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    if (paymentDiv) paymentDiv.style.display = 'block';
    updateInstallmentInfo();
}

function updateInstallmentInfo() {
    const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const installmentBadge = document.querySelector('.payment-option input[value="card"]')?.closest('.payment-option')?.querySelector('.discount-badge');
    if (installmentBadge) {
        if (total > 150) {
            installmentBadge.textContent = '3x sem juros';
        } else if (total > 100) {
            installmentBadge.textContent = '2x sem juros';
        } else {
            installmentBadge.textContent = 'À vista';
        }
    }
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
        updateCartUI();
        updateInstallmentInfo();
    }
}

function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
    updateInstallmentInfo();
    showToast('Item removido');
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.innerHTML = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

function checkout() {
    if (cart.length === 0) {
        showToast('Adicione itens ao carrinho!');
        return;
    }
    
    const selected = document.querySelector('input[name="payment"]:checked');
    if (!selected) {
        showToast('⚠️ Selecione um método de pagamento!');
        return;
    }
    
    const method = selected.value;
    let total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    let discount = 0;
    let msg = '';
    let parcelamento = '';
    
    if (method === 'pix') { 
        discount = total * 0.10; 
        total -= discount; 
        msg = '✅ PIX confirmado! 10% OFF aplicado.'; 
    } else if (method === 'cash') { 
        discount = total * 0.05; 
        total -= discount; 
        msg = '💰 Dinheiro confirmado! 5% OFF aplicado.'; 
    } else if (method === 'card') {
        if (total > 150) {
            parcelamento = ' (3x sem juros)';
        } else if (total > 100) {
            parcelamento = ' (2x sem juros)';
        }
        msg = `💳 Cartão confirmado!${parcelamento}`;
    }
    
    document.getElementById('cartModal').classList.remove('active');
    
    const letter = document.getElementById('thankyouLetter');
    const infoDiv = document.getElementById('paymentInfo');
    if (infoDiv) {
        let discText = discount > 0 ? `<br><span style="color:#E76F51;">✨ Desconto: R$ ${discount.toFixed(2).replace('.', ',')}</span>` : '';
        let parcelText = parcelamento ? `<br><span style="color:#7AB2D3;">${parcelamento}</span>` : '';
        infoDiv.innerHTML = `<strong>💰 Total: R$ ${total.toFixed(2).replace('.', ',')}</strong>${discText}${parcelText}<br><br>${msg}`;
    }
    if (letter) letter.classList.add('active');
    
    confettiEffect();
    cart = [];
    updateCartUI();
    updateInstallmentInfo();
    document.querySelectorAll('input[name="payment"]').forEach(r => r.checked = false);
}

function fecharCartaAgradecimento() {
    document.getElementById('thankyouLetter')?.classList.remove('active');
    showToast('❤️ Obrigado! Volte sempre!');
}

function confettiEffect() {
    const colors = ['#F4A261', '#E76F51', '#7AB2D3', '#F4D03F', '#A8D5E8', '#FFD9C5'];
    for (let i = 0; i < 120; i++) {
        const c = document.createElement('div');
        const size = Math.random() * 8 + 4;
        c.style.cssText = `position:fixed; width:${size}px; height:${size}px; background:${colors[Math.floor(Math.random() * colors.length)]}; left:${Math.random() * 100}%; top:-20px; border-radius:${Math.random() > 0.5 ? '50%' : '2px'}; z-index:2001; pointer-events:none; animation:fall ${Math.random() * 2.5 + 1.5}s linear forwards;`;
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 4000);
    }
}

const fallStyle = document.createElement('style');
fallStyle.textContent = `@keyframes fall{0%{transform:translateY(0) rotate(0deg);opacity:1}100%{transform:translateY(100vh) rotate(${Math.random() * 720}deg);opacity:0}}`;
document.head.appendChild(fallStyle);

// ===== FILTROS =====
function setupFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.filter);
            document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

// ===== PROMOÇÕES =====
function setupPromotions() {
    document.querySelectorAll('.btn-promo').forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.dataset.filter;
            // Ativa o filtro correspondente
            document.querySelectorAll('.filter-btn').forEach(fb => {
                fb.classList.toggle('active', fb.dataset.filter === filter);
            });
            renderProducts(filter);
            // Rola para a seção de produtos
            document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

function setupFaq() {
    document.querySelectorAll('.faq-item').forEach(item => {
        item.querySelector('.faq-question')?.addEventListener('click', () => item.classList.toggle('active'));
    });
}

function setupCartModal() {
    const icon = document.getElementById('cartIcon');
    const modal = document.getElementById('cartModal');
    const close = document.getElementById('closeCart');
    icon?.addEventListener('click', () => modal?.classList.add('active'));
    close?.addEventListener('click', () => modal?.classList.remove('active'));
    window.addEventListener('click', e => { if (e.target === modal) modal?.classList.remove('active'); });
    document.getElementById('checkoutBtn')?.addEventListener('click', checkout);
    
    document.querySelectorAll('input[name="payment"]').forEach(input => {
        input.addEventListener('change', updateInstallmentInfo);
    });
}

function createParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;
    for (let i = 0; i < 60; i++) {
        const p = document.createElement('div');
        const size = Math.random() * 6 + 2;
        p.style.cssText = `position:absolute; width:${size}px; height:${size}px; background:rgba(255,255,255,${Math.random() * 0.3 + 0.1}); border-radius:50%; left:${Math.random() * 100}%; top:${Math.random() * 100}%; animation:floatParticle ${Math.random() * 8 + 5}s infinite linear; pointer-events:none;`;
        container.appendChild(p);
    }
}

function setupCursor() {
    const cursor = document.querySelector('.custom-cursor');
    if (cursor && window.innerWidth > 900) {
        document.addEventListener('mousemove', e => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
        document.addEventListener('mousedown', () => {
            cursor.style.width = '20px';
            cursor.style.height = '20px';
        });
        document.addEventListener('mouseup', () => {
            cursor.style.width = '30px';
            cursor.style.height = '30px';
        });
    }
}

function setupMobileMenu() {
    const icon = document.querySelector('.mobile-menu-icon');
    const menu = document.querySelector('.nav-menu');
    if (icon && menu) {
        icon.addEventListener('click', () => {
            const isVisible = menu.style.display === 'flex';
            menu.style.display = isVisible ? 'none' : 'flex';
            if (!isVisible) {
                menu.style.cssText = 'position:absolute; top:70px; left:0; width:100%; background:rgba(255,241,230,0.98); backdrop-filter:blur(16px); padding:30px; flex-direction:column; z-index:999; border-bottom:1px solid rgba(122,178,211,0.10);';
                menu.querySelector('ul').style.flexDirection = 'column';
                menu.querySelectorAll('li').forEach(li => li.style.margin = '12px 0');
            }
        });
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => { if (window.innerWidth <= 900) menu.style.display = 'none'; });
        });
    }
}

function setupContact() {
    const form = document.getElementById('contactForm');
    const fb = document.getElementById('formFeedback');
    form?.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('contactName')?.value.trim();
        const email = document.getElementById('contactEmail')?.value.trim();
        const msg = document.getElementById('contactMsg')?.value.trim();
        if (name && email && msg) {
            fb.textContent = '✨ Mensagem enviada com carinho! ✨';
            fb.style.color = '#7AB2D3';
            form.reset();
            setTimeout(() => fb.textContent = '', 5000);
            showToast('Mensagem enviada!');
        } else {
            fb.textContent = 'Preencha todos os campos.';
            fb.style.color = '#c2410c';
        }
    });
}

function setupNewsletter() {
    document.getElementById('newsletterForm')?.addEventListener('submit', e => {
        e.preventDefault();
        const email = e.target.querySelector('input')?.value.trim();
        if (email) {
            showToast('📧 Inscrição realizada! 10% OFF enviado.');
            e.target.reset();
        }
    });
}

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

function setupDoceriaLightbox() {
    document.querySelectorAll('.doceria-item').forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (img) {
                const box = document.createElement('div');
                box.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.92); backdrop-filter:blur(8px); z-index:3000; display:flex; justify-content:center; align-items:center; cursor:pointer; padding:20px;';
                const big = document.createElement('img');
                big.src = img.src;
                big.style.cssText = 'max-width:90%; max-height:90%; border-radius:20px; box-shadow:0 30px 80px rgba(0,0,0,0.5); animation:scaleIn 0.3s ease;';
                box.appendChild(big);
                box.addEventListener('click', () => box.remove());
                document.body.appendChild(box);
                
                const scaleStyle = document.createElement('style');
                scaleStyle.textContent = `@keyframes scaleIn{from{transform:scale(0.8);opacity:0}to{transform:scale(1);opacity:1}}`;
                document.head.appendChild(scaleStyle);
            }
        });
    });
}

function setupAboutStats() {
    document.querySelectorAll('.stat-item').forEach(item => {
        item.addEventListener('click', function() {
            const stat = this.dataset.stat;
            const messages = {
                'sabores': '🍰 Temos mais de 50 sabores diferentes para você experimentar!',
                'avaliacao': '⭐ Nossos clientes nos avaliam com 4.9 estrelas!',
                'amor': '❤️ Cada doce é feito com 100% de amor e dedicação!'
            };
            showToast(messages[stat] || 'Sweet Cake é puro amor!');
        });
    });
}

// ===== FORMULÁRIO DE REQUISIÇÃO DE PESSOAL =====
function setupCareerForm() {
    const form = document.getElementById('careerForm');
    const fb = document.getElementById('careerFeedback');
    
    // ===== TOGGLE "OUTRA VAGA" =====
    const outraVagaCheck = document.getElementById('outraVagaCheck');
    const outraVagaFields = document.getElementById('outraVagaFields');
    
    outraVagaCheck?.addEventListener('change', function() {
        if (this.checked) {
            outraVagaFields.style.display = 'block';
            outraVagaFields.style.animation = 'fadeInUp 0.4s ease';
        } else {
            outraVagaFields.style.display = 'none';
        }
    });
    
    // ===== FILE UPLOAD PRINCIPAL =====
    const fileInput = document.getElementById('curriculo');
    const fileArea = document.getElementById('fileUploadArea');
    const fileNameDisplay = document.getElementById('fileNameDisplay');
    const fileNameText = document.getElementById('fileNameText');
    
    fileArea?.addEventListener('click', () => fileInput?.click());
    
    fileInput?.addEventListener('change', function() {
        if (this.files && this.files.length > 0) {
            const file = this.files[0];
            fileNameText.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
            fileNameDisplay.style.display = 'block';
            showToast(`📎 Arquivo selecionado: ${file.name}`);
        }
    });
    
    // ===== FILE UPLOAD PARA OUTRA VAGA =====
    const fileInputOutra = document.getElementById('curriculoOutra');
    const fileAreaOutra = document.getElementById('fileUploadAreaOutra');
    const fileNameDisplayOutra = document.getElementById('fileNameDisplayOutra');
    const fileNameTextOutra = document.getElementById('fileNameTextOutra');
    
    fileAreaOutra?.addEventListener('click', () => fileInputOutra?.click());
    
    fileInputOutra?.addEventListener('change', function() {
        if (this.files && this.files.length > 0) {
            const file = this.files[0];
            fileNameTextOutra.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
            fileNameDisplayOutra.style.display = 'block';
            showToast(`📎 Currículo para outra vaga: ${file.name}`);
        }
    });
    
    // ===== SUBMIT =====
    form?.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nome = document.getElementById('requisitanteNome')?.value.trim();
        const cargo = document.getElementById('requisitanteCargo')?.value.trim();
        const data = document.getElementById('dataSolicitacao')?.value;
        const cargoVaga = document.getElementById('cargoVaga')?.value.trim();
        const numVagas = document.getElementById('numeroVagas')?.value;
        const superior = document.getElementById('superiorImediato')?.value.trim();
        const remunIni = document.getElementById('remuneracaoInicial')?.value.trim();
        const remun90 = document.getElementById('remuneracaoApos90')?.value.trim();
        const diasSemana = document.getElementById('diasSemana')?.value.trim();
        const horarioTrabalho = document.getElementById('horarioTrabalho')?.value.trim();
        
        // Verifica se a "Outra Vaga" está marcada e se os campos estão preenchidos
        const outraCheck = document.getElementById('outraVagaCheck');
        const outraCargo = document.getElementById('outraVagaCargo')?.value.trim();
        const outraMotivo = document.getElementById('outraVagaMotivo')?.value.trim();
        
        if (nome && cargo && data && cargoVaga && numVagas && superior && remunIni && remun90 && diasSemana && horarioTrabalho) {
            
            let mensagem = '✅ Requisição enviada com sucesso!';
            
            if (outraCheck?.checked) {
                if (!outraCargo || !outraMotivo) {
                    fb.textContent = '⚠️ Preencha os campos de "Outra Vaga" (cargo e motivo).';
                    fb.style.color = '#c2410c';
                    showToast('⚠️ Preencha os campos de "Outra Vaga"!');
                    return;
                }
                mensagem += ' Sua candidatura para outra vaga também foi registrada.';
            }
            
            fb.textContent = mensagem;
            fb.style.color = '#2e7d32';
            showToast('📋 Requisição enviada com sucesso!');
            setTimeout(() => fb.textContent = '', 6000);
            
            // Resetar campos
            document.getElementById('cargoVaga').value = '';
            document.getElementById('numeroVagas').value = '1';
            document.getElementById('superiorImediato').value = '';
            document.getElementById('justificativa').value = '';
            document.getElementById('descricaoAtividades').value = '';
            document.getElementById('remuneracaoInicial').value = '';
            document.getElementById('remuneracaoApos90').value = '';
            document.getElementById('diasSemana').value = '';
            document.getElementById('horarioTrabalho').value = '';
            document.getElementById('assinatura').value = '';
            document.getElementById('dataFinalSeletivo').value = '';
            document.getElementById('custoSelecao').value = '';
            document.getElementById('numEntrevistas').value = '0';
            document.getElementById('contratados').value = '';
            document.getElementById('dataAdmissao').value = '';
            document.getElementById('horasProcesso').value = '';
            document.getElementById('qtdCurriculos').value = '0';
            document.getElementById('qtdCandidatosAceitaram').value = '0';
            document.getElementById('contatosLigacoes').value = '';
            document.getElementById('outrosRequisitos').value = '';
            document.getElementById('conhecimentoExperiencia').value = '';
            document.getElementById('atitudesDesejaveis').value = '';
            document.getElementById('formacao').value = '';
            document.getElementById('idadeMin').value = '20';
            document.getElementById('idadeMax').value = '50';
            document.getElementById('estadoCivil').value = '';
            
            // Resetar "Outra Vaga"
            if (outraVagaCheck) {
                outraVagaCheck.checked = false;
                outraVagaFields.style.display = 'none';
                document.getElementById('outraVagaCargo').value = '';
                document.getElementById('outraVagaMotivo').value = '';
            }
            
            // Resetar arquivos
            if (fileInput) {
                fileInput.value = '';
                fileNameDisplay.style.display = 'none';
            }
            if (fileInputOutra) {
                fileInputOutra.value = '';
                fileNameDisplayOutra.style.display = 'none';
            }
            
            // Resetar checkboxes
            document.querySelectorAll('.checkbox-grid input[type="checkbox"]').forEach(cb => cb.checked = false);
            
            // Resetar radios (exceto os fixos)
            document.querySelectorAll('.radio-group input[type="radio"]').forEach(r => {
                if (r.name === 'sexo' && r.value === 'Masculino') r.checked = true;
                else if (r.name === 'disponibilidade' && r.value === 'Sim') r.checked = true;
                else if (r.name === 'habilitacao' && r.value === 'Não') r.checked = true;
                else r.checked = false;
            });
            
        } else {
            fb.textContent = '⚠️ Preencha todos os campos obrigatórios (*).';
            fb.style.color = '#c2410c';
            showToast('⚠️ Preencha os campos obrigatórios!');
        }
    });
}

// ===== DOMContentLoaded =====
document.addEventListener('DOMContentLoaded', () => {
    initHeroCarousel();
    renderProducts('all');
    setupFilters();
    setupPromotions();
    setupFaq();
    setupCartModal();
    createParticles();
    setupCursor();
    setupMobileMenu();
    setupContact();
    setupNewsletter();
    setupSmoothScroll();
    setupDoceriaLightbox();
    setupAboutStats();
    setupCareerForm();
    
    window.changeQty = changeQty;
    window.removeItem = removeItem;
    window.fecharCartaAgradecimento = fecharCartaAgradecimento;
});

const particleStyle = document.createElement('style');
particleStyle.textContent = `@keyframes floatParticle{0%{transform:translateY(0) rotate(0deg);opacity:0}50%{opacity:0.8}100%{transform:translateY(-100vh) rotate(360deg);opacity:0}}`;
document.head.appendChild(particleStyle);