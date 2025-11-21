// スパイクデータのサンプル
const spikes = [
    {
        id: "1",
        name: "StayG Velocity Pro",
        desc: "圧倒的な軽量性と加速力。",
        image: "supaiku.jpg",
        specs: {
            重量: "180g",
            アッパー素材: "合成繊維",
            アウトソール: "ナイロン+TPU",
            グリップ性能: "高",
            推奨ポジション: "フォワード"
        }
    },
    {
        id: "2",
        name: "StayG Control Master",
        desc: "ピンポイントなボールコントロールを実現。",
        image: "model2.jpg",
        specs: {
            重量: "200g",
            アッパー素材: "人工皮革",
            アウトソール: "TPU",
            グリップ性能: "中",
            推奨ポジション: "ミッドフィールダー"
        }
    },
    {
        id: "3",
        name: "StayG Grip Force",
        desc: "雨天でも安定するグリップ力。",
        image: "model3.jpg",
        specs: {
            重量: "210g",
            アッパー素材: "合成皮革",
            アウトソール: "ラバー/TPU",
            グリップ性能: "非常に高",
            推奨ポジション: "ディフェンダー"
        }
    }, 
    {
        id: "4",
        name: "StayG Grip Force",
        desc: "ドリブルに特化したスパイク",
        image: "model4.jpg",
        specs: {
            重量: "200g",
            アッパー素材: "合成皮革",
            アウトソール: "ラバー/TPU",
            グリップ性能: "中",
            推奨ポジション: "全てのポジション"
        }
    }
];

// URLからID取得
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// 該当データを検索
const spike = spikes.find(s => s.id === id);

if(spike){
    document.getElementById("mainImage").src = spike.image;
    document.getElementById("mainImage").alt = spike.name;
    document.getElementById("productName").textContent = spike.name;
    document.getElementById("productDesc").textContent = spike.desc;

    const specList = document.getElementById("specList");
    specList.innerHTML = "";
    for(const [key, value] of Object.entries(spike.specs)){
        const li = document.createElement("li");
        li.textContent = `${key}: ${value}`;
        specList.appendChild(li);
    }
} else {
    document.getElementById("productName").textContent = "スパイクが見つかりません";
    document.getElementById("productDesc").textContent = "";
}
