"use strict";

const WONDERS = [
    {
        index: 1,
        name: "Vịnh Hạ Long",
        description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        image: "images/1-vinh-ha-long.jpg",
        alt: "Toàn cảnh Vịnh Hạ Long với bãi cát và hàng dừa xanh ở Quảng Ninh",
        width: 1280,
        height: 855,
    },
    {
        index: 2,
        name: "Hang Sơn Đoòng",
        description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        image: "images/2-son-doong.jpg",
        alt: "Khung cảnh kỳ vĩ bên trong Hang Sơn Đoòng thuộc Quảng Bình",
        width: 768,
        height: 1024,
    },
    {
        index: 3,
        name: "Thác Bản Giốc",
        description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        image: "images/3-thac-ban-gioc.jpg",
        alt: "Thác Bản Giốc đổ nước trắng xóa giữa núi non Cao Bằng",
        width: 1280,
        height: 960,
    },
    {
        index: 4,
        name: "Fansipan",
        description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
        image: "images/4-fansipan.jpg",
        alt: "Biển mây trên đỉnh núi Fansipan thuộc Lào Cai",
        width: 1280,
        height: 854,
    },
    {
        index: 5,
        name: "Đồng bằng sông Cửu Long",
        description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        image: "images/5-mekong.jpg",
        alt: "Chợ nổi tấp nập trên sông nước Đồng bằng sông Cửu Long",
        width: 1280,
        height: 853,
    },
    {
        index: 6,
        name: "Động Phong Nha",
        description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        image: "images/6-phong-nha.jpg",
        alt: "Hệ thống thạch nhũ tự nhiên lung linh trong Động Phong Nha",
        width: 1280,
        height: 763,
    },
];

const renderWonders = () => {
    const grid = document.getElementById("wonders-grid");
    if (!grid) return;

    const fragment = document.createDocumentFragment();

    WONDERS.forEach((item) => {
        const card = document.createElement("article");
        card.className = "wonder-card the";

        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.alt;
        img.width = item.width;
        img.height = item.height;
        img.decoding = "async";
        if (item.index === 1) {
            img.setAttribute("fetchpriority", "high");
        }

        const body = document.createElement("div");
        body.className = "wonder-body";

        const title = document.createElement("h2");
        title.className = "wonder-title";
        title.textContent = `${item.index}. ${item.name}`;

        const desc = document.createElement("p");
        desc.className = "wonder-desc";
        desc.textContent = item.description;

        body.append(title, desc);
        card.append(img, body);
        fragment.append(card);
    });

    grid.textContent = "";
    grid.append(fragment);
};

renderWonders();
