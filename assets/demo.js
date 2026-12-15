const choices = document.querySelector('.choices');
const tabs = [...choices.querySelectorAll('button')];
const lists = [...document.querySelectorAll('.sheet')];

choices.hidden = false;
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => {
    tabs.forEach((option, i) => {
      option.setAttribute('aria-pressed', String(i === index));
      lists[i].hidden = i !== index;
    });
  });
});

for (const list of lists) {
  const items = [...list.querySelectorAll('input')];
  const meter = list.querySelector('.meter');
  const reset = list.querySelector('.reset');
  meter.hidden = reset.hidden = false;
  function update() {
    const count = items.filter(item => item.checked).length;
    list.querySelector('output').textContent = count + ' / ' + items.length;
    meter.firstElementChild.style.width = count / items.length * 100 + '%';
    reset.disabled = count === 0;
  }
  reset.addEventListener('click', () => {
    items.forEach(item => { item.checked = false; });
    update();
  });
  list.addEventListener('change', update);
  update();
}
