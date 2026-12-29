const filters = document.querySelector('#filters')
const search = filters.elements.query
const genre = filters.elements.genre
const normalize = text => text.toLowerCase().replaceAll('ё', 'е').trim()
const films = Array.from(document.querySelectorAll('.gallery-item'), card => ({
  card,
  title: normalize(card.querySelector('h3').textContent),
  genres: card.querySelector('p').textContent.split('•')[1].split(',').map(normalize)
}))
const genres = new Set(films.flatMap(f => f.genres))
for (const g of [...genres].sort()) {
  genre.add(new Option(g[0].toUpperCase() + g.slice(1), g))
}
function update() {
  let count = 0
  const term = normalize(search.value)
  for (const film of films) {
    film.card.hidden = !film.title.includes(term) ||
      (genre.value !== '' && !film.genres.includes(genre.value))
    if (!film.card.hidden) count++
  }
  document.querySelector('#matches').textContent = count
    ? 'Найдено: ' + count + ' из ' + films.length
    : 'Ничего не найдено. Измени запрос или сбрось фильтры.'
}
filters.oninput = update
filters.onsubmit = event => event.preventDefault()
filters.onreset = () => requestAnimationFrame(update)
filters.hidden = false
update()
  
