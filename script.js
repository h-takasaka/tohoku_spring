document.addEventListener('DOMContentLoaded', () => {
    const onsenList = [
        {
            name: '乳頭温泉郷',
            prefecture: '秋田県',
            description: '十和田・八幡平国立公園の乳頭山麓に点在する七湯の総称。それぞれが独自の源泉を持ち、多様な泉質の温泉を楽しめます。',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Nyuto_onsen_Tsurunoyu_201803.jpg/1280px-Nyuto_onsen_Tsurunoyu_201803.jpg',
            mapLink: 'https://www.google.com/maps/search/?api=1&query=乳頭温泉郷'
        },
        {
            name: '銀山温泉',
            prefecture: '山形県',
            description: '大正ロマンの風情が漂う温泉街。ガス灯が灯る夕暮れ時は特に幻想的で、まるでタイムスリップしたかのような感覚を味わえます。',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Ginzan-Onsen-Yamagata-Japan.jpg/1280px-Ginzan-Onsen-Yamagata-Japan.jpg',
            mapLink: 'https://www.google.com/maps/search/?api=1&query=銀山温泉'
        },
        {
            name: '蔵王温泉',
            prefecture: '山形県',
            description: '強酸性の硫黄泉で知られ、美肌の湯として人気。冬にはスキーと樹氷、そして温泉を一度に楽しめる魅力的な場所です。',
            image: 'https://images.pexels.com/photos/18238533/pexels-photo-18238533/free-photo-of-light-city-road-landscape.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            mapLink: 'https://www.google.com/maps/search/?api=1&query=蔵王温泉'
        },
        {
            name: '秋保温泉',
            prefecture: '宮城県',
            description: '仙台の奥座敷として知られ、名取川の渓谷沿いに旅館が立ち並びます。皇室も訪れた歴史ある名湯です。',
            image: 'https://images.pexels.com/photos/12899234/pexels-photo-12899234.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            mapLink: 'https://www.google.com/maps/search/?api=1&query=秋保温泉'
        },
        {
            name: '酸ヶ湯温泉',
            prefecture: '青森県',
            description: '八甲田山中に位置する一軒宿の温泉。総ヒバ造りの大浴場「ヒバ千人風呂」は圧巻の広さを誇ります。',
            image: 'https://images.pexels.com/photos/14797393/pexels-photo-14797393.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            mapLink: 'https://www.google.com/maps/search/?api=1&query=酸ヶ湯温泉'
        },
        {
            name: '花巻温泉郷',
            prefecture: '岩手県',
            description: '豊かな自然に囲まれた、大小さまざまな温泉地の集まり。宮沢賢治ゆかりの地としても知られています。',
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop',
            mapLink: 'https://www.google.com/maps/search/?api=1&query=花巻温泉郷'
        }
    ];

    const onsenContainer = document.getElementById('onsen-list');

    onsenList.forEach(onsen => {
        const card = document.createElement('div');
        card.className = 'onsen-card';

        card.innerHTML = `
            <img src="${onsen.image}" alt="${onsen.name}の風景">
            <div class="onsen-card-content">
                <h2>${onsen.name}</h2>
                <p class="prefecture">${onsen.prefecture}</p>
                <p>${onsen.description}</p>
                <a href="${onsen.mapLink}" target="_blank" rel="noopener noreferrer">地図で見る</a>
            </div>
        `;
        onsenContainer.appendChild(card);
    });
});
