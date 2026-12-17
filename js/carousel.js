const track = document.getElementById('carouselTrack');
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');
    const cells = Array.from(track.children);

    let index = 0; // индекс левой видимой карточки, активная = index + 1 (центр)

    const VISIBLE = 3;

    function maxIndex() {
      return Math.max(0, cells.length - VISIBLE);
    }

    function update() {
      // Сдвиг ленты: по одной карточке за клик
      const step = 100 / VISIBLE;
      track.style.transform = `translateX(-${index * step}%)`;

      cells.forEach((cell, i) => {
        cell.classList.toggle('is-active', i === index + 1);
        cell.classList.toggle('is-muted', i !== index + 1);
      });

      btnPrev.disabled = index === 0;
      btnNext.disabled = index === maxIndex();
    }

    btnPrev.addEventListener('click', () => {
      if (index > 0) { index--; update(); }
    });

    btnNext.addEventListener('click', () => {
      if (index < maxIndex()) { index++; update(); }
    });

    update();
