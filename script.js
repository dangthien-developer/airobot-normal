// Key validation
const keyInput = document.getElementById('keyInput');
const validateBtn = document.getElementById('validateBtn');
const keyError = document.getElementById('keyError');
const keyGate = document.getElementById('keyGate');
const mainApp = document.getElementById('mainApp');

validateBtn.addEventListener('click', validateKey);
keyInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') validateKey();
});

function validateKey() {
    const key = keyInput.value.trim();
    
    if (key.length >= 8) {
        keyError.classList.remove('show');
        keyGate.classList.add('hidden');
        mainApp.style.display = 'block';
        document.getElementById('displayKey').textContent = key.substring(0, 8) + '...';
        
        // Initialize stats chart
        initStatsChart();
    } else {
        keyError.classList.add('show');
    }
}

function logout() {
    if (confirm('Bạn có chắc muốn đăng xuất?')) {
        mainApp.style.display = 'none';
        keyGate.classList.remove('hidden');
        keyInput.value = '';
    }
}

// Page navigation
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageId).classList.add('active');
    
    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    event.target.classList.add('active');
}

function showContactPage() {
    keyGate.classList.add('hidden');
    mainApp.style.display = 'block';
    showPage('contact');
}

// MD5 Analysis
function analyzeMD5() {
    const md5Input = document.getElementById('md5Input').value.trim();
    const validHex = /^[0-9a-fA-F]{32}$/;

    if (!validHex.test(md5Input)) {
        alert('Vui lòng nhập MD5 hợp lệ (32 ký tự hex)!');
        return;
    }

    // Extract digits from MD5
    const digits = md5Input.split('').filter(c => /[0-9]/.test(c)).map(Number);
    const games = [];
    
    for (let i = 0; i <= digits.length - 3; i += 3) {
        const dice1 = (digits[i] % 6) + 1;
        const dice2 = (digits[i + 1] % 6) + 1;
        const dice3 = (digits[i + 2] % 6) + 1;
        const total = dice1 + dice2 + dice3;
        const result = (total >= 4 && total <= 10) ? 'Xỉu' : (total >= 11 && total <= 17) ? 'Tài' : 'Hòa';
        games.push({ dice: [dice1, dice2, dice3], total, result });
    }

    // Calculate percentages
    const totalGames = games.length;
    const taiCount = games.filter(g => g.result === 'Tài').length;
    const xiuCount = games.filter(g => g.result === 'Xỉu').length;
    const taiPercent = totalGames ? ((taiCount / totalGames) * 100).toFixed(1) : 0;
    const xiuPercent = totalGames ? ((xiuCount / totalGames) * 100).toFixed(1) : 0;

    // Display results
    document.getElementById('displayMD5').textContent = md5Input.substring(0, 16) + '...';
    document.getElementById('taiPercent').textContent = taiPercent + '%';
    document.getElementById('xiuPercent').textContent = xiuPercent + '%';
    document.getElementById('taiCount').textContent = taiCount + ' phiên';
    document.getElementById('xiuCount').textContent = xiuCount + ' phiên';

    // Display game results
    const resultsList = document.getElementById('resultsList');
    resultsList.innerHTML = '';
    
    const diceIcons = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
    
    games.forEach((game, index) => {
        const resultItem = document.createElement('div');
        resultItem.className = 'result-item';
        resultItem.innerHTML = `
            <div class="result-info">
                <span class="result-session">Phiên ${index + 1}</span>
                <div class="dice-display">
                    ${game.dice.map(d => diceIcons[d - 1]).join('')}
                </div>
                <span class="result-total">= ${game.total}</span>
            </div>
            <div class="result-badge ${game.result.toLowerCase()}">${game.result}</div>
        `;
        resultsList.appendChild(resultItem);
    });

    document.getElementById('resultsSection').classList.add('show');
}

function copyMD5() {
    const md5 = document.getElementById('md5Input').value;
    navigator.clipboard.writeText(md5).then(() => {
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = '✅ Đã sao chép';
        setTimeout(() => {
            btn.textContent = originalText;
        }, 2000);
    });
}

// Contact form
function sendMessage(event) {
    event.preventDefault();
    alert('Tin nhắn đã được gửi! Chúng tôi sẽ phản hồi sớm nhất.');
    event.target.reset();
}

// Statistics Chart
function initStatsChart() {
    const ctx = document.getElementById('statsChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Tài', 'Xỉu', 'Hòa'],
            datasets: [{
                data: [52.3, 47.7, 0],
                backgroundColor: ['#3b82f6', '#22c55e', '#6b7280'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#f9fafb',
                        font: { size: 14 }
                    }
                },
                title: {
                    display: true,
                    text: 'Tỷ Lệ Tài/Xỉu Tổng Hợp',
                    color: '#f9fafb',
                    font: { size: 16, weight: 'bold' }
                }
            }
        }
    });
}