document.addEventListener('DOMContentLoaded', () => {
    console.log('DOMContentLoaded fired.'); // Debug log

    const onsenList = [
        {
            name: '乳頭温泉郷',
            prefecture: '秋田県',
            description: '十和田・八幡平国立公園の乳頭山麓に点在する七湯の総称。それぞれが独自の源泉を持ち、多様な泉質の温泉を楽しめます。', 
            image: 'images/nyutoonsen.jpg',
            detailPage: 'nyuto.html',
            spots: ['田沢湖', '乳頭山', '秋田駒ヶ岳'],
            gourmet: ['きりたんぽ鍋', 'いぶりがっこ', '比内地鶏']
        },
        {
            name: '銀山温泉',
            prefecture: '山形県',
            description: '大正ロマンの風情が漂う温泉街。ガス灯が灯る夕暮れ時は特に幻想的で、まるでタイムスリップしたかのような感覚を味わえます。',
            image: 'images/ginzanonsen.jpg',
            detailPage: 'ginzan.html',
            spots: ['白銀の滝', '和楽足湯', '銀山洞'],
            gourmet: ['蕎麦', '山形牛', 'だんご']
        },
        {
            name: '蔵王温泉',
            prefecture: '山形県',
            description: '強酸性の硫黄泉で知られ、美肌の湯として人気。冬にはスキーと樹氷、そして温泉を一度に楽しめる魅力的な場所です。',
            image: 'images/zaou.jpg',
            detailPage: 'zao.html',
            spots: ['蔵王の樹氷', '蔵王ロープウェイ', 'お釜'],
            gourmet: ['ジンギスカン', '玉こんにゃく', '山形ラーメン']
        },
        {
            name: '秋保温泉',
            prefecture: '宮城県',
            description: '仙台の奥座敷として知られ、名取川の渓谷沿いに旅館が立ち並びます。皇室も訪れた歴史ある名湯です。',
            image: 'images/akiu.jpg',
            detailPage: 'akiu.html',
            spots: ['磊々峡', '秋保大滝', '秋保工芸の里'],
            gourmet: ['仙台牛', '笹かまぼこ', 'ずんだ餅']
        },
        {
            name: '酸ヶ湯温泉',
            prefecture: '青森県',
            description: '八甲田山中に位置する一軒宿の温泉。総ヒバ造りの大浴場「ヒバ千人風呂」は圧巻の広さを誇ります。',
            image: 'images/酸ヶ湯温泉.jpg',
            detailPage: 'sukayu.html',
            spots: ['八甲田山', '城ヶ倉大橋', '睡蓮沼'],
            gourmet: ['青森りんご', '大間のマグロ', 'せんべい汁']
        },
        {
            name: '花巻温泉郷',
            prefecture: '岩手県',
            description: '豊かな自然に囲まれた、大小さまざまな温泉地の集まり。宮沢賢治ゆかりの地としても知られています。',
            image: 'images/hanamaki.jpg',
            detailPage: 'hanamaki.html',
            spots: ['宮沢賢治童話村', '花巻温泉バラ園', '釜淵の滝'],
            gourmet: ['わんこそば', '盛岡冷麺', '前沢牛']
        }
    ];

    const onsenContainer = document.getElementById('onsen-list');

    if (onsenContainer) {
        console.log('Onsen list container found.'); // Debug log
        onsenList.forEach(onsen => {
            const card = document.createElement('div');
            card.className = 'onsen-card';

            card.innerHTML = `
                <img src="${onsen.image}" alt="${onsen.name}の風景">
                <div class="onsen-card-content">
                    <h2>${onsen.name}</h2>
                    <p class="prefecture">${onsen.prefecture}</p>
                    <p>${onsen.description}</p>
                    <a href="${onsen.detailPage}" class="detail-button">詳しく見る</a>
                </div>
            `;
            onsenContainer.appendChild(card);
        });
    }

    // 詳細ページ用の処理
    console.log('Checking for detail page.'); // Debug log
    const detailPageMatch = window.location.pathname.match(/[^\\/]+?\.html$/);
    if (detailPageMatch) {
        console.log('Detail page matched:', detailPageMatch[0]); // Debug log
        const currentPageFile = detailPageMatch[0];
        const currentOnsen = onsenList.find(onsen => onsen.detailPage === currentPageFile);

        if (currentOnsen) {
            console.log('Current onsen data found:', currentOnsen.name); // Debug log
            document.getElementById('onsen-main-image').src = currentOnsen.image;
            document.getElementById('onsen-main-image').alt = currentOnsen.name + 'の風景';
            document.getElementById('onsen-name').textContent = currentOnsen.name;
            document.getElementById('onsen-prefecture').textContent = currentOnsen.prefecture;
            document.getElementById('onsen-description-text').textContent = currentOnsen.description;

            const spotsList = document.getElementById('spots-list');
            spotsList.innerHTML = ''; // Clear existing content
            currentOnsen.spots.forEach(spot => {
                const li = document.createElement('li');
                li.textContent = spot;
                spotsList.appendChild(li);
            });

            const gourmetList = document.getElementById('gourmet-list');
            gourmetList.innerHTML = ''; // Clear existing content
            currentOnsen.gourmet.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                gourmetList.appendChild(li);
            });

            // Google Mapリンクの更新 (仮のリンク)
            const mapLink = document.getElementById('onsen-map-link');
            if (mapLink) {
                mapLink.href = `https://www.google.com/maps/search/?api=1&query=${currentOnsen.name}`;
            }
        } else {
            console.log('Current onsen data NOT found for:', currentPageFile); // Debug log
        }
    } else {
        console.log('Not a detail page or regex failed.'); // Debug log
    }
});
