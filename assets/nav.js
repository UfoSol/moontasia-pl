// Moontasia — menu: na telefonie przewija pasek podstron tak, żeby aktywna podstrona była widoczna
(function () {
  const on = document.querySelector(".subnav a.on");
  if (on && on.parentElement.scrollWidth > on.parentElement.clientWidth) {
    const box = on.parentElement;
    box.scrollLeft = on.offsetLeft - (box.clientWidth - on.offsetWidth) / 2;
  }
})();
