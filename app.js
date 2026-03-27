// Data Formulator Pro - 交互逻辑
// 融合 VSCode 布局 + Data Formulator 风格

document.addEventListener('DOMContentLoaded', function() {
    initDatasourceToggle();
    initPanelTabs();
    initChartTypeSelector();
    initColorThemes();
    initAutoResize();
    drawCharts();
});

// ========================================
// 数据源展开/收起
// ========================================
function initDatasourceToggle() {
    const datasourceItems = document.querySelectorAll('.datasource-item');
    
    datasourceItems.forEach(item => {
        const header = item.querySelector('.datasource-header');
        if (header) {
            header.addEventListener('click', () => {
                item.classList.toggle('expanded');
            });
        }
    });
    
    // 数据表选择
    const tableItems = document.querySelectorAll('.table-item');
    tableItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            tableItems.forEach(t => t.classList.remove('active'));
            item.classList.add('active');
            
            // 更新底部面板的数据表标签
            const tableName = item.querySelector('span').textContent;
            updateDataTableTab(tableName);
        });
    });
}

function updateDataTableTab(tableName) {
    const badge = document.querySelector('.panel-tab[data-panel="data-table"] .tab-badge');
    if (badge) {
        badge.textContent = tableName;
    }
}

// ========================================
// 底部面板标签切换
// ========================================
function initPanelTabs() {
    const panelTabs = document.querySelectorAll('.panel-tab');
    const panels = document.querySelectorAll('.panel-content > div');
    
    panelTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetPanel = tab.dataset.panel;
            
            // 切换标签状态
            panelTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // 切换面板
            panels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === `${targetPanel}-panel`) {
                    panel.classList.add('active');
                }
            });
        });
    });
}

// ========================================
// 图表类型选择器
// ========================================
function initChartTypeSelector() {
    const typeBtns = document.querySelectorAll('.chart-type-options .type-btn');
    
    typeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            typeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // 这里可以添加切换图表类型的逻辑
            console.log('切换到图表类型:', btn.title);
        });
    });
}

// ========================================
// 颜色主题选择
// ========================================
function initColorThemes() {
    const themeOptions = document.querySelectorAll('.theme-option');
    
    themeOptions.forEach(option => {
        option.addEventListener('click', () => {
            themeOptions.forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            
            // 这里可以添加切换颜色主题的逻辑
            console.log('切换颜色主题');
        });
    });
}

// ========================================
// 自动调整输入框高度
// ========================================
function initAutoResize() {
    const textarea = document.querySelector('.input-box textarea');
    
    if (textarea) {
        textarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = Math.min(this.scrollHeight, 120) + 'px';
        });
        
        // 发送按钮点击事件
        const sendBtn = document.querySelector('.send-btn');
        if (sendBtn) {
            sendBtn.addEventListener('click', () => {
                const message = textarea.value.trim();
                if (message) {
                    addUserMessage(message);
                    textarea.value = '';
                    textarea.style.height = 'auto';
                    
                    // 模拟 AI 回复
                    setTimeout(() => {
                        simulateAIResponse();
                    }, 1000);
                }
            });
        }
        
        // Enter 发送，Shift+Enter 换行
        textarea.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendBtn.click();
            }
        });
    }
}

// ========================================
// 添加用户消息
// ========================================
function addUserMessage(text) {
    const chatMessages = document.querySelector('.chat-messages');
    const time = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
    
    const messageHTML = `
        <div class="message user">
            <div class="message-avatar">
                <i class="fas fa-user"></i>
            </div>
            <div class="message-content">
                <div class="message-header">
                    <span class="message-author">你</span>
                    <span class="message-time">${time}</span>
                </div>
                <div class="message-body">
                    <p>${escapeHtml(text)}</p>
                </div>
            </div>
        </div>
    `;
    
    chatMessages.insertAdjacentHTML('beforeend', messageHTML);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ========================================
// 模拟 AI 回复
// ========================================
function simulateAIResponse() {
    const chatMessages = document.querySelector('.chat-messages');
    const time = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
    
    const messageHTML = `
        <div class="message ai">
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="message-header">
                    <span class="message-author">AI 助手</span>
                    <span class="message-time">${time}</span>
                </div>
                <div class="message-body">
                    <p>收到你的请求！我正在分析数据...</p>
                    <div class="processing-steps">
                        <div class="step completed">
                            <i class="fas fa-check-circle"></i>
                            <span>解析查询意图</span>
                        </div>
                        <div class="step completed">
                            <i class="fas fa-check-circle"></i>
                            <span>执行数据查询</span>
                        </div>
                        <div class="step">
                            <i class="fas fa-spinner fa-spin"></i>
                            <span>生成可视化...</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    chatMessages.insertAdjacentHTML('beforeend', messageHTML);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // 2秒后完成
    setTimeout(() => {
        completeAIResponse();
    }, 2000);
}

function completeAIResponse() {
    const chatMessages = document.querySelector('.chat-messages');
    const time = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
    
    const messageHTML = `
        <div class="message ai">
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="message-header">
                    <span class="message-author">AI 助手</span>
                    <span class="message-time">${time}</span>
                </div>
                <div class="message-body">
                    <p>分析完成！以下是生成的图表：</p>
                    <div class="generated-chart">
                        <div class="chart-header">
                            <span class="chart-title">数据分析结果</span>
                            <div class="chart-actions">
                                <button class="chart-action-btn" title="编辑图表"><i class="fas fa-edit"></i></button>
                                <button class="chart-action-btn" title="下载图表"><i class="fas fa-download"></i></button>
                                <button class="chart-action-btn" title="添加到仪表盘"><i class="fas fa-th-large"></i></button>
                            </div>
                        </div>
                        <div class="chart-container">
                            <div class="chart-placeholder">
                                <i class="fas fa-chart-bar" style="font-size: 48px; opacity: 0.5;"></i>
                            </div>
                        </div>
                        <div class="chart-insights">
                            <div class="insight-item">
                                <i class="fas fa-lightbulb" style="color: var(--accent-warning);"></i>
                                <span>发现关键洞察：数据呈现明显上升趋势</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    chatMessages.insertAdjacentHTML('beforeend', messageHTML);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // 更新图表数量
    updateChartCount();
}

function updateChartCount() {
    const badge = document.querySelector('.panel-tab[data-panel="charts"] .tab-badge');
    if (badge) {
        const currentCount = parseInt(badge.textContent) || 0;
        badge.textContent = currentCount + 1;
    }
}

// ========================================
// 绘制图表（使用 Canvas）
// ========================================
function drawCharts() {
    drawTrendChart();
    drawCategoryChart();
    drawMiniCharts();
}

// 绘制趋势图
function drawTrendChart() {
    const canvas = document.getElementById('trendChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth || 600;
    canvas.height = 200;
    
    const width = canvas.width;
    const height = canvas.height;
    
    // 清除画布
    ctx.clearRect(0, 0, width, height);
    
    // 模拟数据 - 月度销售趋势
    const data = [1.2, 1.5, 2.8, 2.3, 2.1, 1.9, 1.6, 1.8, 2.2, 2.5, 2.7, 3.0];
    const labels = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    const maxValue = Math.max(...data) * 1.1;
    
    // 绘制网格线
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.lineWidth = 1;
    
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // 绘制折线
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, 'rgba(25, 118, 210, 0.2)');
    gradient.addColorStop(1, 'rgba(25, 118, 210, 0)');
    
    ctx.beginPath();
    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = padding + chartHeight - (value / maxValue) * chartHeight;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.strokeStyle = '#1976d2';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // 填充区域
    ctx.lineTo(width - padding, height - padding);
    ctx.lineTo(padding, height - padding);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
    
    // 绘制数据点
    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = padding + chartHeight - (value / maxValue) * chartHeight;
        
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#1976d2';
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
    });
    
    // 绘制标签
    ctx.fillStyle = '#757575';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    
    labels.forEach((label, index) => {
        const x = padding + (chartWidth / (labels.length - 1)) * index;
        ctx.fillText(label, x, height - 15);
    });
}

// 绘制类别饼图
function drawCategoryChart() {
    const canvas = document.getElementById('categoryChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth || 300;
    canvas.height = 150;
    
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2 - 50;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 20;
    
    // 模拟数据
    const data = [
        { label: '电子产品', value: 35, color: '#1976d2' },
        { label: '配件', value: 25, color: '#9c27b0' },
        { label: '音频', value: 20, color: '#4caf50' },
        { label: '穿戴设备', value: 15, color: '#ff9800' },
        { label: '其他', value: 5, color: '#00bcd4' }
    ];
    
    let currentAngle = -Math.PI / 2;
    const total = data.reduce((sum, item) => sum + item.value, 0);
    
    data.forEach(item => {
        const sliceAngle = (item.value / total) * Math.PI * 2;
        
        // 绘制扇形
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fillStyle = item.color;
        ctx.fill();
        
        // 绘制边框
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        currentAngle += sliceAngle;
    });
    
    // 绘制中心圆（环形图效果）
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.5, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    
    // 绘制图例
    let legendY = 20;
    const legendX = width - 90;
    
    ctx.textAlign = 'left';
    ctx.font = '11px Inter, sans-serif';
    
    data.forEach(item => {
        // 图例颜色块
        ctx.fillStyle = item.color;
        ctx.fillRect(legendX, legendY - 8, 12, 12);
        
        // 图例文字
        ctx.fillStyle = '#212121';
        ctx.fillText(`${item.label} ${item.value}%`, legendX + 18, legendY + 2);
        
        legendY += 22;
    });
}

// 绘制迷你图表
function drawMiniCharts() {
    // 迷你趋势图
    const miniChart1 = document.getElementById('miniChart1');
    if (miniChart1) {
        const ctx = miniChart1.getContext('2d');
        miniChart1.width = 180;
        miniChart1.height = 100;
        
        const data = [1.2, 1.5, 2.8, 2.3, 2.1, 1.9, 1.6, 1.8, 2.2, 2.5, 2.7, 3.0];
        const padding = 10;
        const chartWidth = miniChart1.width - padding * 2;
        const chartHeight = miniChart1.height - padding * 2;
        const maxValue = Math.max(...data);
        
        // 绘制折线
        ctx.beginPath();
        data.forEach((value, index) => {
            const x = padding + (chartWidth / (data.length - 1)) * index;
            const y = padding + chartHeight - (value / maxValue) * chartHeight;
            
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });
        
        ctx.strokeStyle = '#1976d2';
        ctx.lineWidth = 2;
        ctx.stroke();
    }
    
    // 迷你饼图
    const miniChart2 = document.getElementById('miniChart2');
    if (miniChart2) {
        const ctx = miniChart2.getContext('2d');
        miniChart2.width = 180;
        miniChart2.height = 100;
        
        const centerX = miniChart2.width / 2;
        const centerY = miniChart2.height / 2;
        const radius = 35;
        
        const colors = ['#1976d2', '#9c27b0', '#4caf50', '#ff9800', '#00bcd4'];
        const values = [35, 25, 20, 15, 5];
        const total = values.reduce((a, b) => a + b, 0);
        
        let currentAngle = -Math.PI / 2;
        
        values.forEach((value, index) => {
            const sliceAngle = (value / total) * Math.PI * 2;
            
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
            ctx.closePath();
            ctx.fillStyle = colors[index];
            ctx.fill();
            
            currentAngle += sliceAngle;
        });
    }
}

// ========================================
// 工具函数
// ========================================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ========================================
// 窗口大小改变时重绘图表
// ========================================
window.addEventListener('resize', () => {
    drawCharts();
});

// ========================================
// 对话历史点击切换
// ========================================
document.querySelectorAll('.conversation-item').forEach(item => {
    item.addEventListener('click', () => {
        document.querySelectorAll('.conversation-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
    });
});

// ========================================
// 图表操作按钮
// ========================================
document.querySelectorAll('.chart-action-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = btn.title;
        console.log('图表操作:', action);
        
        // 编辑按钮切换编辑器显示
        if (action === '编辑图表') {
            btn.classList.toggle('active');
        }
    });
});

// ========================================
// 表格排序功能
// ========================================
document.querySelectorAll('.data-table th i').forEach(icon => {
    icon.addEventListener('click', (e) => {
        e.stopPropagation();
        const th = icon.parentElement;
        const isAscending = icon.classList.contains('fa-sort') || icon.classList.contains('fa-sort-down');
        
        // 重置所有排序图标
        document.querySelectorAll('.data-table th i').forEach(i => {
            i.className = 'fas fa-sort';
        });
        
        // 设置当前排序图标
        icon.className = isAscending ? 'fas fa-sort-up' : 'fas fa-sort-down';
        
        console.log('排序:', th.textContent.trim(), isAscending ? '升序' : '降序');
    });
});

// ========================================
// 底部面板操作
// ========================================
document.querySelectorAll('.panel-action-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const action = btn.title;
        const bottomPanel = document.querySelector('.bottom-panel');
        
        if (action === '关闭面板') {
            bottomPanel.style.display = 'none';
        } else if (action === '最大化') {
            if (bottomPanel.style.height === '60vh') {
                bottomPanel.style.height = 'var(--panel-height)';
                btn.innerHTML = '<i class="fas fa-expand"></i>';
            } else {
                bottomPanel.style.height = '60vh';
                btn.innerHTML = '<i class="fas fa-compress"></i>';
            }
        }
    });
});

// ========================================
// 工具栏按钮
// ========================================
document.querySelectorAll('.toolbar-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const action = btn.title;
        console.log('工具栏操作:', action);
        
        if (action === '选择数据表') {
            // 滚动到数据源区域
            const datasourcesSection = document.querySelector('.datasources-section');
            if (datasourcesSection) {
                datasourcesSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// ========================================
// 新建按钮
// ========================================
document.querySelectorAll('.new-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const title = btn.title;
        console.log('新建:', title);
        
        if (title === '新建对话') {
            // 清空当前对话
            const chatMessages = document.querySelector('.chat-messages');
            chatMessages.innerHTML = `
                <div class="message system">
                    <div class="message-avatar">
                        <i class="fas fa-robot"></i>
                    </div>
                    <div class="message-content">
                        <div class="message-header">
                            <span class="message-author">AI 助手</span>
                            <span class="message-time">${new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <div class="message-body">
                            <p>你好！我是你的数据助手。我可以帮助你：</p>
                            <ul>
                                <li>分析数据并生成可视化图表</li>
                                <li>创建数据转换和清洗流程</li>
                                <li>生成数据报告和洞察</li>
                            </ul>
                            <p>请从左侧选择一个数据表，或告诉我你想分析什么数据。</p>
                        </div>
                    </div>
                </div>
            `;
        }
    });
});

// ========================================
// 元数据编辑弹出框
// ========================================
function initMetadataModal() {
    const modal = document.getElementById('metadata-modal');
    const editBtns = document.querySelectorAll('.datasource-edit-btn');
    const closeBtn = document.getElementById('modal-close-btn');
    const cancelBtn = document.getElementById('modal-cancel-btn');
    const saveBtn = document.getElementById('modal-save-btn');
    const aiGenerateBtn = document.getElementById('ai-generate-btn');
    const aiSuggestBtn = document.getElementById('ai-suggest-btn');
    const modalDatasourceName = document.getElementById('modal-datasource-name');
    
    // 打开弹出框
    editBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const datasourceName = btn.dataset.datasource;
            if (modalDatasourceName) {
                modalDatasourceName.textContent = datasourceName;
            }
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // 关闭弹出框
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
    
    // 点击遮罩关闭
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // 保存
    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            console.log('保存元数据');
            // 这里添加保存逻辑
            closeModal();
        });
    }
    
    // AI 自动生成
    if (aiGenerateBtn) {
        aiGenerateBtn.addEventListener('click', () => {
            simulateAIGenerate();
        });
    }
    
    // AI 建议
    if (aiSuggestBtn) {
        aiSuggestBtn.addEventListener('click', () => {
            simulateAISuggest();
        });
    }
    
    // 数据表切换
    const tableItems = document.querySelectorAll('.metadata-table-item');
    tableItems.forEach(item => {
        item.addEventListener('click', () => {
            tableItems.forEach(t => t.classList.remove('active'));
            item.classList.add('active');
            
            const tableName = item.dataset.table;
            document.getElementById('current-table-name').textContent = tableName;
            
            // 这里可以加载对应表的字段信息
            console.log('切换到表:', tableName);
        });
    });
}

// 模拟 AI 生成元数据
function simulateAIGenerate() {
    const datasourceDesc = document.getElementById('datasource-description');
    const tableDescs = document.querySelectorAll('.table-description');
    const fieldDescs = document.querySelectorAll('.field-description');
    
    // 模拟 AI 生成的描述
    const descriptions = {
        datasource: '销售数据库包含公司所有销售渠道的交易记录，包括线上和线下销售数据。数据涵盖2024年全年，用于销售分析、业绩评估和市场趋势预测。',
        tables: {
            sales_2024: '存储2024年所有销售交易记录，每笔交易包含产品信息、销售数量、金额、客户信息、销售区域等关键字段。',
            products: '产品主数据表，包含所有在售产品的基本信息、分类、定价等。',
            customers: '客户信息表，记录客户的基本资料、购买历史、会员等级等。'
        }
    };
    
    // 填充数据源描述
    if (datasourceDesc && !datasourceDesc.value) {
        typeWriter(datasourceDesc, descriptions.datasource);
    }
    
    // 填充表描述
    tableDescs.forEach((textarea, index) => {
        if (!textarea.value) {
            const tableNames = ['sales_2024', 'products', 'customers'];
            typeWriter(textarea, descriptions.tables[tableNames[index]]);
        }
    });
}

// 模拟 AI 建议
function simulateAISuggest() {
    const fieldDescs = document.querySelectorAll('.field-description');
    
    // 高亮需要关注的字段
    fieldDescs.forEach(input => {
        if (!input.value) {
            input.style.borderColor = '#ff9800';
            input.placeholder = 'AI 建议：添加此字段的描述以提升分析准确性';
            
            setTimeout(() => {
                input.style.borderColor = '';
            }, 3000);
        }
    });
}

// 打字机效果
function typeWriter(element, text, speed = 30) {
    let i = 0;
    element.value = '';
    element.focus();
    
    function type() {
        if (i < text.length) {
            element.value += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initMetadataModal();
    initSkillsModal();
    initSkillsFileList();
    initCopyButtons();
    initConversationSwitch();
    initTemplateSelector();
});

// ========================================
// 对话切换功能
// ========================================
function initConversationSwitch() {
    const conversationItems = document.querySelectorAll('.conversation-item');
    const chatSalesAnalysis = document.getElementById('chat-sales-analysis');
    const chatErpReport = document.getElementById('chat-erp-report');
    const chatTitle = document.getElementById('current-chat-title');
    
    conversationItems.forEach(item => {
        item.addEventListener('click', () => {
            // 移除所有激活状态
            conversationItems.forEach(i => i.classList.remove('active'));
            // 激活当前项
            item.classList.add('active');
            
            // 获取对话标题
            const title = item.querySelector('.conversation-title').textContent;
            
            // 切换对话内容
            if (title === '销售数据分析') {
                // 显示销售数据分析对话
                if (chatSalesAnalysis) chatSalesAnalysis.style.display = 'flex';
                if (chatErpReport) chatErpReport.style.display = 'none';
                if (chatTitle) chatTitle.textContent = 'AI 数据助手 - 销售数据分析';
            } else if (title === 'ERP应收查询报表') {
                // 显示 ERP 报表对话
                if (chatSalesAnalysis) chatSalesAnalysis.style.display = 'none';
                if (chatErpReport) chatErpReport.style.display = 'flex';
                if (chatTitle) chatTitle.textContent = 'AI 数据助手 - ERP应收查询报表';
            } else if (title === '用户行为分析') {
                // 其他对话暂时显示销售数据分析
                if (chatSalesAnalysis) chatSalesAnalysis.style.display = 'flex';
                if (chatErpReport) chatErpReport.style.display = 'none';
                if (chatTitle) chatTitle.textContent = 'AI 数据助手 - 用户行为分析';
            } else if (title === '月度报表生成') {
                if (chatSalesAnalysis) chatSalesAnalysis.style.display = 'flex';
                if (chatErpReport) chatErpReport.style.display = 'none';
                if (chatTitle) chatTitle.textContent = 'AI 数据助手 - 月度报表生成';
            }
            
            console.log('切换到对话:', title);
        });
    });
}

// ========================================
// Skills 编辑弹出框
// ========================================
function initSkillsModal() {
    const modal = document.getElementById('skills-modal');
    const editBtn = document.getElementById('edit-skills-btn');
    const closeBtn = document.getElementById('skills-modal-close');
    const cancelBtn = document.getElementById('skills-modal-cancel');
    const saveBtn = document.getElementById('skills-modal-save');
    const aiGenerateBtn = document.getElementById('skills-ai-generate');
    const addTemplateBtn = document.querySelector('.add-template-btn');
    
    // 打开弹出框
    if (editBtn) {
        editBtn.addEventListener('click', () => {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // 关闭弹出框
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
    
    // 点击遮罩关闭
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // 保存
    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            console.log('保存 Skills');
            // 这里添加保存逻辑
            closeModal();
        });
    }
    
    // AI 优化规则
    if (aiGenerateBtn) {
        aiGenerateBtn.addEventListener('click', () => {
            simulateAIOptimizeSkills();
        });
    }
    
    // 添加新模板
    if (addTemplateBtn) {
        addTemplateBtn.addEventListener('click', () => {
            addNewTemplate();
        });
    }
    
    // 删除模板
    document.querySelectorAll('.template-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const templateItem = btn.closest('.template-item');
            if (templateItem) {
                templateItem.remove();
            }
        });
    });
}

// 模拟 AI 优化 Skills
function simulateAIOptimizeSkills() {
    const analysisRules = document.getElementById('analysis-rules');
    const attentionNotes = document.getElementById('attention-notes');
    
    const optimizedRules = `• 优先关注销售额和增长率指标，特别是月度环比变化
• 对比分析时以月度为单位，同时考虑季节性因素
• 重点关注前10名热销产品和后5名滞销产品
• 分析时区分线上和线下渠道，分别给出洞察
• 涉及同比分析时，注意排除异常月份的影响`;
    
    const optimizedNotes = `• 排除测试数据、异常值和重复记录
• 注意数据的时间范围一致性，避免跨期混淆
• 处理缺失值时先进行确认，不要随意填充
• 涉及金额时注意单位统一（元/万元），并在报告中注明
• 发现数据质量问题时及时提醒用户`;
    
    if (analysisRules && !analysisRules.value) {
        typeWriter(analysisRules, optimizedRules);
    }
    
    if (attentionNotes && !attentionNotes.value) {
        setTimeout(() => {
            typeWriter(attentionNotes, optimizedNotes);
        }, 500);
    }
}

// 切换模板选择器折叠状态
function toggleTemplateSelector() {
    const selector = document.querySelector('.template-selector');
    if (selector) {
        selector.classList.toggle('collapsed');
        console.log('模板选择器:', selector.classList.contains('collapsed') ? '折叠' : '展开');
    }
}

// 分析模板选择器
function initTemplateSelector() {
    const templateChips = document.querySelectorAll('.template-chip');
    const textarea = document.querySelector('.chat-input-area textarea');
    
    // 模板内容映射
    const templateContents = {
        'daily-summary': '请帮我生成今日数据汇总报告，包含：\n1. 今日销售总额和订单数量\n2. 各渠道销售占比\n3. 热销产品TOP5\n4. 与昨日的环比数据',
        'weekly-report': '请生成本周销售分析报告，需要包含：\n1. 本周销售总额及环比上周增长率\n2. 各品类销售表现\n3. 新客户获取数量\n4. 关键业务指标分析\n5. 下周销售预测',
        'monthly-analysis': '请进行月度趋势分析：\n1. 本月销售额及同比增长率\n2. 月度销售趋势图表\n3. 各区域销售表现对比\n4. 产品类别销售占比\n5. 异常数据识别和分析',
        'top-products': '请查询热销产品排行：\n1. 按销售额排序的TOP10产品\n2. 按销量排序的TOP10产品\n3. 各品类最佳表现产品\n4. 产品增长趋势分析',
        'customer-analysis': '请进行客户行为分析：\n1. 客户分层统计（新客/老客/VIP）\n2. 客户购买频次分析\n3. 客户地域分布\n4. 高价值客户识别\n5. 客户流失预警',
        'inventory-check': '请执行库存盘点查询：\n1. 当前库存总量及价值\n2. 低库存预警商品清单\n3. 滞销商品统计\n4. 库存周转率分析\n5. 建议补货清单',
        'receivable-query': '请查询应收款情况：\n1. 未收款订单汇总\n2. 按客户统计应收金额\n3. 逾期账款清单\n4. 账龄分析\n5. 生成催款建议',
        'data-quality': '请执行数据质量检查：\n1. 缺失值统计\n2. 重复数据检测\n3. 异常值识别\n4. 数据一致性验证\n5. 生成数据清洗建议'
    };
    
    templateChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const templateKey = chip.getAttribute('data-template');
            const content = templateContents[templateKey];
            
            if (content && textarea) {
                // 将模板内容填入输入框
                textarea.value = content;
                textarea.focus();
                
                // 调整文本框高度
                textarea.style.height = 'auto';
                textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
                
                // 视觉反馈
                chip.style.background = 'var(--df-primary)';
                chip.style.color = 'white';
                chip.style.borderColor = 'var(--df-primary)';
                
                setTimeout(() => {
                    chip.style.background = '';
                    chip.style.color = '';
                    chip.style.borderColor = '';
                }, 300);
                
                console.log('选择模板:', chip.querySelector('span').textContent);
            }
        });
    });
}

// 复制功能
function initCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const container = btn.closest('.generated-report, .generated-code');
            let textToCopy = '';
            
            if (container.classList.contains('generated-report')) {
                // 复制报告内容
                const content = container.querySelector('.report-content');
                textToCopy = extractReportText(content);
            } else if (container.classList.contains('generated-code')) {
                // 复制代码
                const code = container.querySelector('code');
                textToCopy = code ? code.textContent : '';
            }
            
            if (textToCopy) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    const originalHTML = btn.innerHTML;
                    btn.innerHTML = '<i class="fas fa-check"></i> 已复制';
                    btn.style.color = 'var(--df-success)';
                    btn.style.borderColor = 'var(--df-success)';
                    
                    setTimeout(() => {
                        btn.innerHTML = originalHTML;
                        btn.style.color = '';
                        btn.style.borderColor = '';
                    }, 2000);
                }).catch(err => {
                    console.error('复制失败:', err);
                });
            }
        });
    });
}

// 提取报告文本
function extractReportText(element) {
    let text = '';
    
    // 遍历所有子元素
    element.querySelectorAll('.report-section').forEach(section => {
        const title = section.querySelector('h4');
        if (title) {
            text += title.textContent + '\n';
            text += '='.repeat(title.textContent.length) + '\n\n';
        }
        
        // 提取列表项
        section.querySelectorAll('li').forEach(li => {
            text += '• ' + li.textContent + '\n';
        });
        
        // 提取问题项
        section.querySelectorAll('.issue-item').forEach(issue => {
            const title = issue.querySelector('.issue-title');
            const detail = issue.querySelector('.issue-detail');
            const code = issue.querySelector('.fix-code');
            
            if (title) text += '【' + title.textContent + '】\n';
            if (detail) text += detail.textContent + '\n';
            if (code) text += '修复代码: ' + code.textContent + '\n';
            text += '\n';
        });
        
        text += '\n';
    });
    
    return text.trim();
}

// 添加新模板
function addNewTemplate() {
    const templateList = document.querySelector('.template-list');
    const addBtn = document.querySelector('.add-template-btn');
    
    const newTemplate = document.createElement('div');
    newTemplate.className = 'template-item';
    newTemplate.innerHTML = `
        <div class="template-header">
            <input type="text" class="template-name-input" placeholder="模板名称" style="flex: 1; padding: 6px 10px; border: 1px solid var(--border-color); border-radius: 4px; font-size: 13px; outline: none;">
            <button class="template-delete" style="margin-left: 10px;"><i class="fas fa-trash"></i></button>
        </div>
        <textarea class="template-content" placeholder="输入指令模板内容..."></textarea>
    `;
    
    templateList.insertBefore(newTemplate, addBtn);
    
    // 聚焦到新模板的名称输入框
    const nameInput = newTemplate.querySelector('.template-name-input');
    if (nameInput) {
        nameInput.focus();
    }
    
    // 绑定删除事件
    const deleteBtn = newTemplate.querySelector('.template-delete');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            newTemplate.remove();
        });
    }
}

// ========================================
// Skills 文件列表交互
// ========================================
function initSkillsFileList() {
    // 文件夹展开/折叠
    const folderHeaders = document.querySelectorAll('.folder-header');
    folderHeaders.forEach(header => {
        header.addEventListener('click', (e) => {
            // 如果点击的是编辑按钮，不触发折叠
            if (e.target.closest('.folder-edit-btn')) {
                return;
            }
            
            const folder = header.closest('.skill-folder');
            const content = folder.querySelector('.folder-content');
            const toggle = header.querySelector('.folder-toggle');
            const icon = header.querySelector('.folder-icon');
            
            if (folder.classList.contains('expanded')) {
                // 折叠
                folder.classList.remove('expanded');
                content.style.display = 'none';
                toggle.classList.remove('fa-chevron-down');
                toggle.classList.add('fa-chevron-right');
                icon.classList.remove('fa-folder-open');
                icon.classList.add('fa-folder');
            } else {
                // 展开
                folder.classList.add('expanded');
                content.style.display = 'block';
                toggle.classList.remove('fa-chevron-right');
                toggle.classList.add('fa-chevron-down');
                icon.classList.remove('fa-folder');
                icon.classList.add('fa-folder-open');
            }
        });
    });
    
    // 文件项点击
    const skillFileItems = document.querySelectorAll('.skill-file-item');
    skillFileItems.forEach(item => {
        item.addEventListener('click', () => {
            // 移除其他项的激活状态
            skillFileItems.forEach(i => i.classList.remove('active'));
            // 激活当前项
            item.classList.add('active');
            
            const fileName = item.querySelector('.skill-file-name').textContent;
            const folderName = item.closest('.skill-folder').querySelector('.folder-name').textContent;
            console.log('打开 Skill 文件:', folderName + '/' + fileName);
            
            // 这里可以添加打开文件编辑器的逻辑
            openSkillEditor(folderName + '/' + fileName);
        });
    });
    
    // 文件夹编辑按钮
    const folderEditBtns = document.querySelectorAll('.folder-edit-btn');
    folderEditBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const folderName = btn.closest('.skill-folder').querySelector('.folder-name').textContent;
            console.log('编辑文件夹:', folderName);
            // 这里可以添加编辑文件夹的逻辑
        });
    });
}

// 打开 Skill 文件编辑器
function openSkillEditor(fileName) {
    const modal = document.getElementById('skills-modal');
    const modalTitle = modal.querySelector('.modal-title span');
    
    // 更新标题
    if (modalTitle) {
        modalTitle.innerHTML = `编辑 Skills - <span style="font-family: Consolas, Monaco, monospace; font-size: 14px;">${fileName}</span>`;
    }
    
    // 显示弹出框
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // 这里可以根据文件名加载对应的内容
    loadSkillContent(fileName);
}

// 加载 Skill 文件内容
function loadSkillContent(fileName) {
    const analysisRules = document.getElementById('analysis-rules');
    const attentionNotes = document.getElementById('attention-notes');
    
    // 模拟根据文件名加载不同内容
    const skillContents = {
        'analysis-rules.md': {
            rules: '• 优先关注销售额和增长率指标\n• 对比分析时以月度为单位\n• 重点关注前10名热销产品',
            notes: ''
        },
        'attention-notes.md': {
            rules: '',
            notes: '• 排除测试数据和异常值\n• 注意数据的时间范围一致性\n• 处理缺失值时先进行确认'
        },
        'weekly-report.md': {
            rules: '• 周报重点关注周环比变化\n• 包含上周对比和趋势分析',
            notes: '• 每周一自动生成\n• 排除节假日影响'
        },
        'trend-analysis.md': {
            rules: '• 趋势分析至少包含3个月数据\n• 识别增长/下降的主要原因',
            notes: '• 注意季节性因素\n• 标注异常波动'
        },
        'data-quality.md': {
            rules: '• 检查数据完整性\n• 验证数值范围合理性',
            notes: '• 发现质量问题及时提醒\n• 记录数据异常处理日志'
        }
    };
    
    const content = skillContents[fileName];
    if (content && analysisRules) {
        analysisRules.value = content.rules || '';
    }
    if (content && attentionNotes) {
        attentionNotes.value = content.notes || '';
    }
}
