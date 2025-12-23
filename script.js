// 中国地级市数据（部分示例，实际需要完整数据）
const cities = [
    "北京市", "天津市", "石家庄市", "唐山市", "秦皇岛市", "邯郸市", "邢台市", "保定市", "张家口市", "承德市",
    "沧州市", "廊坊市", "衡水市", "太原市", "大同市", "阳泉市", "长治市", "晋城市", "朔州市", "晋中市",
    "运城市", "忻州市", "临汾市", "吕梁市", "呼和浩特市", "包头市", "乌海市", "赤峰市", "通辽市", "鄂尔多斯市",
    "呼伦贝尔市", "巴彦淖尔市", "乌兰察布市", "沈阳市", "大连市", "鞍山市", "抚顺市", "本溪市", "丹东市",
    "锦州市", "营口市", "阜新市", "辽阳市", "盘锦市", "铁岭市", "朝阳市", "葫芦岛市", "长春市", "吉林市",
    "四平市", "辽源市", "通化市", "白山市", "松原市", "白城市", "哈尔滨市", "齐齐哈尔市", "鸡西市", "鹤岗市",
    "双鸭山市", "大庆市", "伊春市", "佳木斯市", "七台河市", "牡丹江市", "黑河市", "绥化市", "上海市",
    "南京市", "无锡市", "徐州市", "常州市", "苏州市", "南通市", "连云港市", "淮安市", "盐城市", "扬州市",
    "镇江市", "泰州市", "宿迁市", "杭州市", "宁波市", "温州市", "嘉兴市", "湖州市", "绍兴市", "金华市",
    "衢州市", "舟山市", "台州市", "丽水市", "合肥市", "芜湖市", "蚌埠市", "淮南市", "马鞍山市", "淮北市",
    "铜陵市", "安庆市", "黄山市", "滁州市", "阜阳市", "宿州市", "六安市", "亳州市", "池州市", "宣城市",
    "福州市", "厦门市", "莆田市", "三明市", "泉州市", "漳州市", "南平市", "龙岩市", "宁德市", "南昌市",
    "景德镇市", "萍乡市", "九江市", "新余市", "鹰潭市", "赣州市", "吉安市", "宜春市", "抚州市", "上饶市",
    "济南市", "青岛市", "淄博市", "枣庄市", "东营市", "烟台市", "潍坊市", "济宁市", "泰安市", "威海市",
    "日照市", "临沂市", "德州市", "聊城市", "滨州市", "菏泽市", "郑州市", "开封市", "洛阳市", "平顶山市",
    "安阳市", "鹤壁市", "新乡市", "焦作市", "濮阳市", "许昌市", "漯河市", "三门峡市", "南阳市", "商丘市",
    "信阳市", "周口市", "驻马店市", "武汉市", "黄石市", "十堰市", "宜昌市", "襄阳市", "鄂州市", "荆门市",
    "孝感市", "荆州市", "黄冈市", "咸宁市", "随州市", "长沙市", "株洲市", "湘潭市", "衡阳市", "邵阳市",
    "岳阳市", "常德市", "张家界市", "益阳市", "郴州市", "永州市", "怀化市", "娄底市", "广州市", "韶关市",
    "深圳市", "珠海市", "汕头市", "佛山市", "江门市", "湛江市", "茂名市", "肇庆市", "惠州市", "梅州市",
    "汕尾市", "河源市", "阳江市", "清远市", "东莞市", "中山市", "潮州市", "揭阳市", "云浮市", "南宁市",
    "柳州市", "桂林市", "梧州市", "北海市", "防城港市", "钦州市", "贵港市", "玉林市", "百色市", "贺州市",
    "河池市", "来宾市", "崇左市", "海口市", "三亚市", "三沙市", "儋州市", "重庆市", "成都市", "自贡市",
    "攀枝花市", "泸州市", "德阳市", "绵阳市", "广元市", "遂宁市", "内江市", "乐山市", "南充市", "眉山市",
    "宜宾市", "广安市", "达州市", "雅安市", "巴中市", "资阳市", "贵阳市", "六盘水市", "遵义市", "安顺市",
    "毕节市", "铜仁市", "昆明市", "曲靖市", "玉溪市", "保山市", "昭通市", "丽江市", "普洱市", "临沧市",
    "拉萨市", "日喀则市", "昌都市", "林芝市", "山南市", "那曲市", "西安市", "铜川市", "宝鸡市", "咸阳市",
    "渭南市", "延安市", "汉中市", "榆林市", "安康市", "商洛市", "兰州市", "嘉峪关市", "金昌市", "白银市",
    "天水市", "武威市", "张掖市", "平凉市", "酒泉市", "庆阳市", "定西市", "陇南市", "西宁市", "银川市",
    "石嘴山市", "吴忠市", "固原市", "中卫市", "乌鲁木齐市", "克拉玛依市", "吐鲁番市", "哈密市", "昌吉市",
    "博乐市", "库尔勒市", "阿克苏市", "阿图什市", "喀什市", "和田市", "伊宁市", "塔城市", "阿勒泰市"
];

// 月份信息
const monthInfo = {
    1: { name: "一月", season: "冬季", color: "#3498db" },
    2: { name: "二月", season: "冬春之交", color: "#9b59b6" },
    3: { name: "三月", season: "早春", color: "#2ecc71" },
    4: { name: "四月", season: "春季", color: "#1abc9c" },
    5: { name: "五月", season: "春末夏初", color: "#f1c40f" },
    6: { name: "六月", season: "初夏", color: "#e67e22" },
    7: { name: "七月", season: "夏季", color: "#e74c3c" },
    8: { name: "八月", season: "盛夏", color: "#d35400" },
    9: { name: "九月", season: "初秋", color: "#27ae60" },
    10: { name: "十月", season: "秋季", color: "#8e44ad" },
    11: { name: "十一月", season: "深秋", color: "#c0392b" },
    12: { name: "十二月", season: "初冬", color: "#34495e" }
};

// 随机生成目的地数据
function generateDestinationData(city, month) {
    const seasons = {
        1: "winter", 2: "winter", 3: "spring", 4: "spring", 5: "spring",
        6: "summer", 7: "summer", 8: "summer", 9: "autumn", 10: "autumn",
        11: "autumn", 12: "winter"
    };
    
    const season = seasons[month];
    const popularity = Math.floor(Math.random() * 5) + 1; // 1-5星
    
    // 根据季节生成不同的活动建议
    const activitiesBySeason = {
        spring: ["赏花", "踏青", "徒步", "摄影", "野餐"],
        summer: ["避暑", "游泳", "漂流", "露营", "观星"],
        autumn: ["赏枫", "登山", "采摘", "摄影", "骑行"],
        winter: ["滑雪", "温泉", "冰雕", "美食", "博物馆"]
    };
    
    // 随机生成景点（实际应用中应从数据库获取）
    const attractions = generateRandomAttractions(city, season);
    
    return {
        city,
        month,
        season,
        popularity,
        budget: generateBudget(city, month),
        itinerary: generateItinerary(city, attractions),
        attractions,
        tips: generateTips(city, month, season),
        checklists: generateChecklists(season),
        visualData: generateVisualData()
    };
}

function generateRandomAttractions(city, season) {
    const attractions = [
        "历史博物馆", "古城墙", "自然公园", "美食街", "寺庙", "湖泊",
        "山景", "海滩", "主题公园", "艺术馆", "动物园", "植物园",
        "温泉", "滑雪场", "古镇", "现代建筑", "夜市", "大学校园"
    ];
    
    const count = Math.floor(Math.random() * 4) + 3; // 3-6个景点
    const selected = [];
    
    for (let i = 0; i < count; i++) {
        const randomIndex = Math.floor(Math.random() * attractions.length);
        selected.push(`${city}${attractions[randomIndex]}`);
    }
    
    return [...new Set(selected)]; // 去重
}

function generateBudget(city, month) {
    const baseBudget = {
        "一线城市": 5000,
        "二线城市": 3500,
        "三线城市": 2500,
        "其他": 2000
    };
    
    // 简单分类（实际应更精确）
    const tier = city.includes("北京") || city.includes("上海") || city.includes("广州") || city.includes("深圳") 
        ? "一线城市" 
        : city.length <= 3 ? "二线城市" : "三线城市";
    
    const base = baseBudget[tier] || 2000;
    
    // 根据月份调整
    const monthMultiplier = {
        1: 0.9, 2: 1.2, 3: 1.0, 4: 1.1, 5: 1.2,
        6: 1.0, 7: 1.3, 8: 1.4, 9: 1.1, 10: 1.2,
        11: 0.9, 12: 1.0
    };
    
    const total = Math.floor(base * monthMultiplier[month] * (Math.random() * 0.4 + 0.8));
    
    return {
        total,
        transportation: Math.floor(total * 0.3),
        accommodation: Math.floor(total * 0.4),
        food: Math.floor(total * 0.2),
        activities: Math.floor(total * 0.1)
    };
}

function generateItinerary(city, attractions) {
    const days = Math.floor(Math.random() * 3) + 3; // 3-5天行程
    const itinerary = [];
    
    for (let i = 1; i <= days; i++) {
        const dayAttractions = [];
        const attractionCount = Math.min(3, attractions.length);
        
        // 随机选择当天的景点
        for (let j = 0; j < attractionCount; j++) {
            if (attractions.length > 0) {
                const randomIndex = Math.floor(Math.random() * attractions.length);
                dayAttractions.push(attractions[randomIndex]);
            }
        }
        
        itinerary.push({
            day: i,
            title: `第${i}天：探索${city}`,
            distance: Math.floor(Math.random() * 50) + 20, // 20-70公里
            duration: Math.floor(Math.random() * 4) + 6, // 6-10小时
            activities: dayAttractions.map((att, index) => ({
                time: `${8 + index * 3}:00`,
                activity: `参观${att}`,
                duration: "2小时",
                description: `体验${att}的魅力`
            }))
        });
    }
    
    return itinerary;
}

function generateTips(city, month, season) {
    const tips = {
        spring: [
            "春季气温变化大，建议带外套",
            "注意花粉过敏，备好药品",
            "春季是摄影好时机，带好相机"
        ],
        summer: [
            "夏季炎热，注意防晒",
            "多喝水，预防中暑",
            "注意防蚊虫叮咬"
        ],
        autumn: [
            "秋季干燥，注意保湿",
            "早晚温差大，注意保暖",
            "秋季是收获季节，可以体验采摘"
        ],
        winter: [
            "冬季寒冷，注意保暖",
            "雪地行走注意防滑",
            "泡温泉是不错的选择"
        ]
    };
    
    const citySpecificTips = [
        `在${city}旅行，建议尝试当地特色美食`,
        `${city}的公共交通发达，建议使用公共交通`,
        `了解${city}的文化背景会让旅行更有意义`,
        `与当地人交流可以获得更多旅行建议`
    ];
    
    return [...tips[season], ...citySpecificTips];
}

function generateChecklists(season) {
    const baseItems = {
        luggage: ["身份证/护照", "钱包", "手机充电器", "相机", "常用药品"],
        attractions: ["提前预约门票", "查看开放时间", "规划交通路线"],
        accommodation: ["确认预订信息", "查看酒店设施", "了解入住政策"]
    };
    
    const seasonalItems = {
        spring: ["雨伞", "薄外套", "过敏药"],
        summer: ["防晒霜", "太阳镜", "泳衣", "遮阳帽"],
        autumn: ["外套", "保湿霜", "舒适鞋子"],
        winter: ["厚外套", "手套", "围巾", "保暖内衣"]
    };
    
    return {
        luggage: [...baseItems.luggage, ...seasonalItems[season]],
        attractions: baseItems.attractions,
        accommodation: baseItems.accommodation
    };
}

function generateVisualData() {
    // 生成模拟的可视化数据
    const days = 5;
    const distances = [];
    const elevations = [];
    const timeline = [];
    
    for (let i = 1; i <= days; i++) {
        distances.push({
            day: `第${i}天`,
            distance: Math.floor(Math.random() * 50) + 20
        });
        
        elevations.push({
            point: i * 20,
            elevation: Math.floor(Math.random() * 500) + 100
        });
        
        timeline.push({
            time: `${8 + i}:00`,
            activity: `活动${i}`,
            duration: "2小时"
        });
    }
    
    return { distances, elevations, timeline };
}

// 轮盘功能
class Roulette {
    constructor(canvasId, cities) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.cities = cities;
        this.selectedMonth = null;
        this.spinning = false;
        this.rotation = 0;
        this.speed = 0;
        this.selectedCity = null;
        this.resizeCanvas();
        
        // 绑定事件
        window.addEventListener('resize', () => this.resizeCanvas());
        
        // 初始绘制
        this.draw();
    }
    
    resizeCanvas() {
        const container = this.canvas.parentElement;
        const size = Math.min(container.clientWidth, container.clientHeight);
        this.canvas.width = size;
        this.canvas.height = size;
        this.radius = size / 2;
        this.centerX = this.radius;
        this.centerY = this.radius;
        this.draw();
    }
    
    draw() {
        const ctx = this.ctx;
        const sliceAngle = (2 * Math.PI) / this.cities.length;
        
        // 清除画布
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 绘制轮盘
        for (let i = 0; i < this.cities.length; i++) {
            const angle = this.rotation + i * sliceAngle;
            
            // 绘制扇形
            ctx.beginPath();
            ctx.moveTo(this.centerX, this.centerY);
            ctx.arc(this.centerX, this.centerY, this.radius * 0.9, angle, angle + sliceAngle);
            ctx.closePath();
            
            // 填充颜色
            const hue = (i * 360) / this.cities.length;
            ctx.fillStyle = `hsl(${hue}, 70%, 65%)`;
            ctx.fill();
            ctx.strokeStyle = 'white';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // 绘制文字
            ctx.save();
            ctx.translate(this.centerX, this.centerY);
            ctx.rotate(angle + sliceAngle / 2);
            ctx.textAlign = 'right';
            ctx.fillStyle = 'white';
            ctx.font = 'bold 14px Arial';
            ctx.fillText(this.cities[i], this.radius * 0.85, 5);
            ctx.restore();
        }
        
        // 绘制中心圆
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, this.radius * 0.2, 0, 2 * Math.PI);
        ctx.fillStyle = 'white';
        ctx.fill();
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 3;
        ctx.stroke();
    }
    
    spin(month) {
        if (this.spinning) return;
        
        this.selectedMonth = month;
        this.spinning = true;
        this.speed = 5 + Math.random() * 3;
        
        const spinDuration = 3000 + Math.random() * 2000; // 3-5秒
        const startTime = Date.now();
        
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = elapsed / spinDuration;
            
            if (progress < 1) {
                // 缓动函数
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const currentSpeed = this.speed * (1 - easeOut);
                this.rotation += currentSpeed * (Math.PI / 180);
                this.draw();
                requestAnimationFrame(animate);
            } else {
                this.stop();
            }
        };
        
        animate();
    }
    
    stop() {
        this.spinning = false;
        
        // 计算最终选择
        const sliceAngle = (2 * Math.PI) / this.cities.length;
        const normalizedRotation = this.rotation % (2 * Math.PI);
        const selectedIndex = Math.floor((2 * Math.PI - normalizedRotation) / sliceAngle) % this.cities.length;
        
        this.selectedCity = this.cities[selectedIndex];
        
        // 更新显示
        document.getElementById('selectedCity').textContent = this.selectedCity;
        if (this.selectedMonth) {
            document.getElementById('selectedMonth').textContent = ` · ${monthInfo[this.selectedMonth].name}`;
        }
        
        // 显示结果区域
        setTimeout(() => {
            this.displayResults();
        }, 500);
    }
    
    displayResults() {
        const data = generateDestinationData(this.selectedCity, this.selectedMonth);
        displayDestinationData(data);
        
        document.getElementById('resultsSection').style.display = 'block';
        document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
    }
    
    randomSpin() {
        const randomMonth = Math.floor(Math.random() * 12) + 1;
        const monthElement = document.querySelector(`.month[data-month="${randomMonth}"]`);
        
        // 更新月份选择
        document.querySelectorAll('.month').forEach(m => m.classList.remove('selected'));
        monthElement.classList.add('selected');
        
        // 开始旋转
        this.spin(randomMonth);
    }
}

// 显示目的地数据
function displayDestinationData(data) {
    // 更新标题
    document.getElementById('destinationTitle').textContent = 
        `${data.city} · ${monthInfo[data.month].name} ${data.season === "winter" ? "❄️" : 
          data.season === "spring" ? "🌸" : 
          data.season === "summer" ? "☀️" : "🍂"}`;
    
    // 更新标签
    const tagsContainer = document.getElementById('destinationTags');
    tagsContainer.innerHTML = `
        <span class="tag">${data.season}旅行</span>
        <span class="tag">${data.popularity}星推荐</span>
        <span class="tag">${data.itinerary.length}天行程</span>
        <span class="tag">预算¥${data.budget.total}</span>
    `;
    
    // 预算
    const budgetContent = document.getElementById('budgetContent');
    budgetContent.innerHTML = `
        <div class="budget-card">
            <i class="fas fa-plane"></i>
            <h4>交通费用</h4>
            <div class="budget-amount">¥${data.budget.transportation}</div>
            <p>往返交通及市内交通</p>
        </div>
        <div class="budget-card">
            <i class="fas fa-hotel"></i>
            <h4>住宿费用</h4>
            <div class="budget-amount">¥${data.budget.accommodation}</div>
            <p>${data.itinerary.length - 1}晚住宿</p>
        </div>
        <div class="budget-card">
            <i class="fas fa-utensils"></i>
            <h4>餐饮费用</h4>
            <div class="budget-amount">¥${data.budget.food}</div>
            <p>当地美食体验</p>
        </div>
        <div class="budget-card">
            <i class="fas fa-ticket-alt"></i>
            <h4>活动费用</h4>
            <div class="budget-amount">¥${data.budget.activities}</div>
            <p>景点门票及体验</p>
        </div>
        <div class="budget-card total-card">
            <i class="fas fa-wallet"></i>
            <h4>总预算</h4>
            <div class="budget-amount">¥${data.budget.total}</div>
            <p>人均估算（${data.itinerary.length}天${data.itinerary.length - 1}晚）</p>
        </div>
    `;
    
    // 行程
    const itineraryContent = document.getElementById('itineraryContent');
    itineraryContent.innerHTML = data.itinerary.map(day => `
        <div class="itinerary-day">
            <div class="day-header">
                <div class="day-number">${day.title}</div>
                <div class="day-distance">${day.distance}公里 · ${day.duration}小时</div>
            </div>
            <div class="activities">
                ${day.activities.map(activity => `
                    <div class="activity">
                        <span class="time-badge">${activity.time}</span>
                        <div>
                            <strong>${activity.activity}</strong>
                            <p>${activity.description}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
    
    // 清单
    const checklistContent = document.getElementById('checklistContent');
    checklistContent.innerHTML = `
        <div class="checklist-category">
            <h4><i class="fas fa-suitcase"></i> 行李清单</h4>
            <div class="checklist-items">
                ${data.checklists.luggage.map(item => `
                    <div class="checklist-item">
                        <i class="fas fa-check-circle"></i>
                        <span>${item}</span>
                    </div>
                `).join('')}
            </div>
        </div>
        <div class="checklist-category">
            <h4><i class="fas fa-map-marker-alt"></i> 必玩景点</h4>
            <div class="checklist-items">
                ${data.attractions.map(item => `
                    <div class="checklist-item">
                        <i class="fas fa-star"></i>
                        <span>${item}</span>
                    </div>
                `).join('')}
            </div>
        </div>
        <div class="checklist-category">
            <h4><i class="fas fa-bed"></i> 住宿清单</h4>
            <div class="checklist-items">
                ${data.checklists.accommodation.map(item => `
                    <div class="checklist-item">
                        <i class="fas fa-check"></i>
                        <span>${item}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    // 贴士
    const tipsContent = document.getElementById('tipsContent');
    tipsContent.innerHTML = data.tips.map((tip, index) => `
        <div class="tip-card">
            <i class="fas fa-lightbulb"></i>
            <h4>贴士 ${index + 1}</h4>
            <p>${tip}</p>
        </div>
    `).join('');
    
    // 初始化图表
    initializeCharts(data.visualData);
}

// 初始化图表
function initializeCharts(visualData) {
    // 距离柱状图
    const distanceCtx = document.createElement('canvas');
    document.getElementById('distanceChart').innerHTML = '';
    document.getElementById('distanceChart').appendChild(distanceCtx);
    
    new Chart(distanceCtx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: visualData.distances.map(d => d.day),
            datasets: [{
                label: '每日距离（公里）',
                data: visualData.distances.map(d => d.distance),
                backgroundColor: '#4361ee',
                borderColor: '#3a0ca3',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
    
    // 海拔变化图
    const elevationCtx = document.createElement('canvas');
    document.getElementById('elevationChart').innerHTML = '';
    document.getElementById('elevationChart').appendChild(elevationCtx);
    
    new Chart(elevationCtx.getContext('2d'), {
        type: 'line',
        data: {
            labels: visualData.elevations.map((_, i) => `点${i + 1}`),
            datasets: [{
                label: '海拔高度（米）',
                data: visualData.elevations.map(d => d.elevation),
                borderColor: '#f72585',
                backgroundColor: 'rgba(247, 37, 133, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: false
                }
            }
        }
    });
    
    // 时间线图
    const timelineChart = echarts.init(document.getElementById('timelineChart'));
    const timelineOption = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: visualData.timeline.map(t => t.time)
        },
        yAxis: {
            type: 'value',
            name: '活动时长'
        },
        series: [{
            data: visualData.timeline.map(() => 1),
            type: 'bar',
            itemStyle: {
                color: '#4cc9f0'
            }
        }]
    };
    timelineChart.setOption(timelineOption);
    
    // 路线图（模拟）
    const routeMap = echarts.init(document.getElementById('routeMap'));
    const routeOption = {
        title: {
            text: '旅行路线示意',
            left: 'center'
        },
        tooltip: {},
        series: [{
            type: 'graph',
            layout: 'circular',
            symbolSize: 50,
            roam: true,
            label: {
                show: true
            },
            edgeSymbol: ['circle', 'arrow'],
            edgeSymbolSize: [4, 10],
            data: visualData.timeline.map((t, i) => ({
                name: t.activity,
                x: Math.random() * 100,
                y: Math.random() * 100
            })),
            links: visualData.timeline.slice(0, -1).map((_, i) => ({
                source: i,
                target: i + 1
            })),
            lineStyle: {
                color: 'source',
                curveness: 0.3
            }
        }]
    };
    routeMap.setOption(routeOption);
}

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    // 初始化轮盘
    const roulette = new Roulette('rouletteCanvas', cities);
    
    // 月份选择
    document.querySelectorAll('.month').forEach(month => {
        month.addEventListener('click', function() {
            document.querySelectorAll('.month').forEach(m => m.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
    
    // 随机月份按钮
    document.getElementById('randomMonthBtn').addEventListener('click', function() {
        const randomMonth = Math.floor(Math.random() * 12) + 1;
        document.querySelectorAll('.month').forEach(m => m.classList.remove('selected'));
        document.querySelector(`.month[data-month="${randomMonth}"]`).classList.add('selected');
    });
    
    // 开始旋转按钮
    document.getElementById('spinBtn').addEventListener('click', function() {
        const selectedMonth = document.querySelector('.month.selected');
        if (!selectedMonth) {
            alert('请先选择月份！');
            return;
        }
        const month = parseInt(selectedMonth.dataset.month);
        roulette.spin(month);
    });
    
    // 完全随机按钮
    document.getElementById('customSpinBtn').addEventListener('click', function() {
        roulette.randomSpin();
    });
    
    // 标签页切换
    document.querySelectorAll('.tab-link').forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.dataset.tab;
            
            // 更新活动标签
            document.querySelectorAll('.tab-link').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // 显示对应内容
            document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // 重新选择按钮
    document.getElementById('newSelection').addEventListener('click', function() {
        document.getElementById('resultsSection').style.display = 'none';
        document.querySelectorAll('.month').forEach(m => m.classList.remove('selected'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // 生成PDF按钮
    document.getElementById('generatePDF').addEventListener('click', function() {
        alert('PDF生成功能需要后端支持，可在部署时集成jsPDF库实现。');
    });
    
    // 分享按钮
    document.getElementById('shareBtn').addEventListener('click', function() {
        if (navigator.share) {
            navigator.share({
                title: '我的旅行目的地',
                text: '看我随机选择的旅行目的地！',
                url: window.location.href
            });
        } else {
            alert('链接已复制到剪贴板！');
            navigator.clipboard.writeText(window.location.href);
        }
    });
    
    // 初始随机选择一个月份
    const initialMonth = Math.floor(Math.random() * 12) + 1;
    document.querySelector(`.month[data-month="${initialMonth}"]`).classList.add('selected');
});