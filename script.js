const linkItems = document.querySelectorAll(".link-item");
const copyAllBtn = document.getElementById("copyAllBtn");

const ACTIVE_CLASSES = [
  "bg-[#100d0c]/70",
  "border-white/35",
  "shadow-[0_12px_28px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.32)]",
];
const IDLE_CLASSES = [
  "bg-white/[0.08]",
  "border-white/20",
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]",
];

// Keep dark-glass active highlight synced with pointer hover
linkItems.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    linkItems.forEach((el) => {
      el.classList.remove(...ACTIVE_CLASSES);
      el.classList.add(...IDLE_CLASSES);
    });
    item.classList.remove(...IDLE_CLASSES);
    item.classList.add(...ACTIVE_CLASSES);
  });

  item.addEventListener("mouseleave", () => {
    item.classList.remove(...ACTIVE_CLASSES);
    item.classList.add(...IDLE_CLASSES);
  });
});

function showButtonFeedback(button, tempText, originalText) {
  button.textContent = tempText;
  setTimeout(() => {
    button.textContent = originalText;
  }, 1800);
}

copyAllBtn.addEventListener("click", async () => {
  const urls = Array.from(linkItems).map(
    (item) => `${item.querySelector(".link-title").textContent}: ${item.href}`
  );
  const summary = `Developer GitHub Profiles:\n${urls.join("\n")}`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: "Developers GitHub Profiles",
        text: summary,
      });
      return;
    } catch {
      // Fall back to clipboard copy if share sheet is dismissed/unsupported
    }
  }

  try {
    await navigator.clipboard.writeText(summary);
    showButtonFeedback(copyAllBtn, "Copied All 4 Links ✓", "Share Team Links");
  } catch {
    showButtonFeedback(copyAllBtn, "Ready to Copy Above", "Share Team Links");
  }
});
