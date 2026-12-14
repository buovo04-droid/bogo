const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.querySelector(".sr-only").textContent = isOpen ? "메뉴 열기" : "메뉴 닫기";
  primaryNav.classList.toggle("is-open", !isOpen);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.querySelector(".sr-only").textContent = "메뉴 열기";
    primaryNav.classList.remove("is-open");
  }
});

const benefitContent = {
  daily: {
    kicker: "EVERYDAY REWARD",
    title: "쓸 때마다<br>기분 좋은 한 걸음.",
    description: "생활비 결제와 연결된 직관적인 혜택으로, 지역에서 쓰는 즐거움을 매일 느끼게 합니다.",
    footer: "일상에 자연스럽게",
    index: "BENEFIT 01",
  },
  local: {
    kicker: "LOCAL DISCOVERY",
    title: "익숙한 길에서<br>새로운 가게를.",
    description: "동네 가게와 지역의 이야기를 함께 소개해, 늘 다니던 길에서 새로운 발견을 돕습니다.",
    footer: "동네를 더 가까이",
    index: "BENEFIT 02",
  },
  clear: {
    kicker: "CLEAR INSIGHT",
    title: "내 소비가 만든<br>변화를 한눈에.",
    description: "지역 안에서의 소비와 혜택을 알기 쉽게 보여주고, 작은 선택이 만든 가치를 전합니다.",
    footer: "가치가 보이도록",
    index: "BENEFIT 03",
  },
};

const benefitTabs = document.querySelectorAll(".benefit-tab");
const benefitPanel = document.querySelector("#benefit-panel");

benefitTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const benefit = benefitContent[tab.dataset.benefit];
    benefitTabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
      item.tabIndex = isActive ? 0 : -1;
    });

    benefitPanel.setAttribute("aria-labelledby", tab.id);
    benefitPanel.innerHTML = `
      <div class="benefit-card-top"><span class="mini-icon" aria-hidden="true">✳</span><span class="card-index">${benefit.index}</span></div>
      <div class="benefit-card-content"><p class="benefit-kicker">${benefit.kicker}</p><h3>${benefit.title}</h3><p class="benefit-description">${benefit.description}</p></div>
      <div class="benefit-card-footer"><span>${benefit.footer}</span><span aria-hidden="true">↗</span></div>
    `;
  });
});
