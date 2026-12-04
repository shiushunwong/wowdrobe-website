// Play each benefit video only while its card is hovered/focused, instead of all three autoplaying at once.
document.querySelectorAll('.benefit-card').forEach((card) => {
  const video = card.querySelector('video');
  if (!video) return;

  const play = () => { video.play().catch(() => {}); };
  const pause = () => { video.pause(); video.currentTime = 0; };

  card.addEventListener('mouseenter', play);
  card.addEventListener('mouseleave', pause);
  card.addEventListener('focusin', play);
  card.addEventListener('focusout', pause);
});
