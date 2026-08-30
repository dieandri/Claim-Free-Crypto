// ===== DATA TUGAS DARI BOOKMARKS =====
const tasks = [
    {
        id: 1,
        title: 'Coinserom',
        description: 'Earn on Explore the best crypto posts and earn Bitcoin',
        provider: 'Ptcs',
        rating: 25,
        bonus: '+1.05',
        icon: '🪙',
        url: 'https://coinserom.com/earn-bitcoin?affiliate=3439373437',
        completed: false
    },
    {
        id: 2,
        title: 'Coinpayu',
        description: 'Earn on Explore the best crypto surf and earn Bitcoin',
        provider: 'Surf',
        rating: 25,
        bonus: '+1.05',
        icon: '🎁',
        url: 'https://www.coinpayu.com/?r=dieandri88',
        completed: false
    },
    {
        id: 3,
        title: 'Final Autoclaim',
        description: 'A site that provides cryptocurrency for free or in exchange for completing tasks.',
        provider: 'Surf',
        rating: 25,
        bonus: '+1.05',
        icon: '📱',
        url: 'https://autofaucet.dutchycorp.space/?r=dieandri88',
        completed: false
    },
    {
        id: 4,
        title: 'Free-bonk',
        description: 'Free coin claim site faucet for Bonk cryptocurrency',
        provider: 'Ptcs',
        rating: 25,
        bonus: '+1.05',
        icon: '🪙',
        url: 'https://free-bonk.com/?r=12873',
        completed: false
    },
    {
        id: 5,
        title: 'Faucetcrypto',
        description: 'A trusted multi-coin faucet platform. Earn free crypto by completing micro-tasks.',
        provider: 'Ptcs',
        rating: 25,
        bonus: '+1.05',
        icon: '📢',
        url: 'https://faucetcrypto.com/r/355955',
        completed: false
    },
    {
        id: 6,
        title: 'Faucet gold',
        description: 'Faucet RWA terbaru: hadiah emas digital, saham sintetis, dan stablecoin.',
        provider: 'Ptcs',
        rating: 25,
        bonus: '+1.05',
        icon: '📢',
        url: 'https://faucet.gold/r/15554',
        completed: false
    },
    {
        id: 7,
        title: 'Paid to Click faucet Pay',
        description: 'Dompet mikro pusat hasil faucet kumpulkan, kelola, tarik instan.',
        provider: 'Ptcs',
        rating: 25,
        bonus: '+1.05',
        icon: '💵',
        url: 'https://faucetpay.io/r/453239',
        completed: false
    },
    {
        id: 8,
        title: 'Wheel of gold',
        description: 'A crypto faucet with a unique way to get free coins: spin the wheel of fortune!',
        provider: 'reCAPTCHA',
        rating: 25,
        bonus: '+0.50',
        icon: '☁️',
        url: 'https://wheelofgold.com/?r=107299',
        completed: false
    },
    {
        id: 9,
        title: 'Claim litoshi',
        description: 'Multi option faucet free, no investment required.',
        provider: 'reCAPTCHA',
        rating: 25,
        bonus: '+0.75',
        icon: '✦',
        url: 'https://claimlitoshi.top/?ref=4d135d29c11696b0ded5',
        completed: false
    },
    {
        id: 10,
        title: 'Aruble net',
        description: 'Earn free crypto every 5 minutes',
        provider: 'Ptcs',
        rating: 25,
        bonus: '+0.50',
        icon: '🪙',
        url: 'https://aruble.net/?ref=AD0195910C',
        completed: false
    },
    {
        id: 11,
        title: '99faucet',
        description: 'Free Multicoin Faucet - Claim Every 10 Seconds',
        provider: 'reCAPTCHA',
        rating: 25,
        bonus: '+0.25',
        icon: '⛏️',
        url: 'https://99faucet.com/?r=30462',
        completed: false
    },
    {
        id: 12,
        title: 'Faucet world',
        description: 'High-paying faucet, instant withdrawals, low fees, starting at $1',
        provider: 'Ptcs',
        rating: 25,
        bonus: '+0.50',
        icon: '⛏️',
        url: 'https://faucetworld.in/register?r=85606&utm_source=direct&utm_medium=referral&utm_campaign=invite',
        completed: false
    }
];

// ===== STATE =====
let balance = 0;
let currentFilter = 'all';
let completedTasks = new Set();

// ===== DOM ELEMENTS =====
const taskGrid = document.getElementById('taskGrid');
const balanceDisplay = document.querySelector('.balance');

// ===== RENDER TUGAS =====
function renderTasks(filter = 'all') {
    let filteredTasks = tasks;

    if (filter === 'Ptcs') {
        filteredTasks = tasks.filter(t => t.provider === 'Ptcs');
    } else if (filter === 'reCAPTCHA') {
        filteredTasks = tasks.filter(t => t.provider === 'reCAPTCHA');
    } else if (filter === 'Surf') {
        filteredTasks = tasks.filter(t => t.provider === 'Surf');
    }else if (filter === 'completed') {
        filteredTasks = tasks.filter(t => completedTasks.has(t.id));
    }

    if (filteredTasks.length === 0) {
        taskGrid.innerHTML = `
            <div style="
                text-align: center; 
                padding: 40px 20px; 
                color: var(--text-muted);
                border: 1px dashed var(--border-color);
                border-radius: var(--radius);
            ">
                <p style="font-size: 1.2rem;">📭 Tidak ada tugas</p>
                <p style="font-size: 0.85rem; margin-top: 4px;">Coba filter lain</p>
            </div>
        `;
        return;
    }

    taskGrid.innerHTML = filteredTasks.map(task => {
        const isCompleted = completedTasks.has(task.id);
        const providerClass = task.provider.toLowerCase();
        
        return `
            <div class="task-card" data-id="${task.id}">
                <div class="task-left">
                    <div class="task-icon ${providerClass}">
                        ${task.icon}
                    </div>
                    <div class="task-info">
                        <div class="task-title">
                            ${task.title}
                            ${task.provider === 'Ptcs' ? ' 🔵' : ''}
                            ${task.provider === 'Surf' ? ' 🔵' : ''}
                            ${task.provider === 'reCAPTCHA' ? ' 🟠' : ''}
                        </div>
                        <div class="task-description">${task.description}</div>
                    </div>
                </div>
                <div class="task-meta">
                    <span class="task-provider ${providerClass}">${task.provider}</span>
                    <div class="task-rating">
                        <span class="stars">
                            ${'⭐'.repeat(Math.min(Math.floor(task.rating / 5) || 1, 5))}
                        </span>
                        <span class="rating-value">${task.rating}</span>
                        <span class="rating-value">${task.bonus}</span>
                    </div>
                </div>
                <div class="task-action">
                    ${isCompleted ? 
                        `<span class="btn-view completed" style="cursor:default">✅ Selesai</span>` :
                        `<a href="${task.url}" target="_blank" class="btn-view" onclick="handleView(${task.id}, event)">View</a>`
                    }
                </div>
            </div>
        `;
    }).join('');
}

// ===== HANDLE VIEW =====
function handleView(id, event) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    if (completedTasks.has(id)) {
        showNotification(`✅ Tugas "${task.title}" sudah selesai!`, 'success');
        return;
    }

    // Tandai sebagai selesai
    completedTasks.add(id);
    
    // Update balance
    const bonus = parseFloat(task.bonus.replace('+', ''));
    balance += bonus;
    balanceDisplay.textContent = `Saldo: $${balance.toFixed(2)}`;
    
    // Re-render
    renderTasks(currentFilter);
    
    showNotification(`✅ "${task.title}" selesai! +${task.bonus} USDT`, 'success');
    
    // Buka link di tab baru
    if (task.url && task.url !== '#') {
        setTimeout(() => {
            window.open(task.url, '_blank');
        }, 500);
    }
}

// ===== NOTIFICATION =====
function showNotification(message, type = 'success') {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notif = document.createElement('div');
    notif.className = `notification ${type}`;
    notif.textContent = message;
    document.body.appendChild(notif);

    setTimeout(() => {
        notif.style.opacity = '0';
        notif.style.transition = 'opacity 0.4s';
        setTimeout(() => notif.remove(), 400);
    }, 4000);
}

// ===== FILTER TABS =====
document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', function() {
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');

        const filter = this.dataset.filter;
        currentFilter = filter;
        renderTasks(filter);
    });
});

// ===== MOBILE MENU =====
const menuToggle = document.getElementById('menuToggle');
menuToggle?.addEventListener('click', () => {
    const links = document.querySelector('.nav-actions');
    links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
});

// ===== RENDER AWAL =====
renderTasks('all');

// ===== CONSOLE =====
console.log('💰 Free Claim Crypto - Task List');
console.log(`📋 Total tugas: ${tasks.length}`);
console.log('💡 Klik "View" untuk menyelesaikan tugas!');